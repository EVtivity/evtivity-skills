#!/usr/bin/env python3
"""Check the repository's skills against the Agent Skills rules and this repo's rules.

Complements the skills-ref validator (run in CI) with checks that need no install:
- name: 1 to 64 characters, lowercase letters, digits and single hyphens, equal to the directory
- description: 1 to 350 characters, with a "Not for" clause
- SKILL.md at most 14000 characters (about 3500 tokens), with no correction of the
  website docs ("Page says", "Code does", "the docs say")
- license: MIT
- metadata.evtivity-version: present, X.Y.Z, the same in every skill
- metadata.evtivity-release and evtivity-commit: the CSMS release tag of that version
  and its 40-hex commit, the same in every skill
- body under 500 lines, files referenced from SKILL.md exist, in other skills too (`../evtivity-...`)
- every skill is listed in .claude-plugin/marketplace.json and README.md
- scripts/coverage.json matches the generated references
- a skill with generated references has references/index.md, which lists no other
  page, and its SKILL.md links that index
- every hand-written reference (its first lines say "skill, hand-written.") is linked in
  SKILL.md, and the files it names exist
- every generated reference is linked in SKILL.md or listed in references/index.md

Run from the repo root: python3 scripts/check-skills.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
VERSION_RE = re.compile(r"^\d+\.\d+\.\d+$")
NUM = r"(0|[1-9][0-9]*)"
RELEASE_RE = re.compile(rf"^v{NUM}\.{NUM}\.{NUM}(-(alpha|beta)(\.{NUM})?)?$")
COMMIT_RE = re.compile(r"^[0-9a-f]{40}$")
DESCRIPTION_MAX = 350  # characters: every description is loaded into the agent's context
SKILL_MAX = 14000  # characters, about 3500 tokens: the whole body loads when the skill triggers
# The website docs are the single source of truth. A skill never corrects them: a wrong
# page is fixed on the website, and the references are regenerated.
CORRECTION_RE = re.compile(r"page says|code does|the docs say|docs and the code differ", re.I)
REF_RE = re.compile(r"`((?:scripts|references|assets)/[A-Za-z0-9._/-]+)`")
SIBLING_RE = re.compile(r"`(\.\./evtivity-[a-z-]+/[A-Za-z0-9._/-]+)`")

# In the first lines of every reference that is edited here, not generated.
HAND_WRITTEN = " skill, hand-written."
INDEX_LINE_RE = re.compile(r"^- `([A-Za-z0-9._-]+\.md)`: ", re.M)


def frontmatter(text: str) -> tuple[dict[str, object], str]:
    """Parse the small YAML subset SKILL.md uses: scalars and one nested map."""
    if not text.startswith("---\n"):
        raise ValueError("no frontmatter")
    end = text.index("\n---\n", 4)
    data: dict[str, object] = {}
    current: dict[str, str] | None = None
    for line in text[4:end].splitlines():
        if not line.strip():
            continue
        if line.startswith("  ") and current is not None:
            key, _, value = line.strip().partition(":")
            current[key.strip()] = value.strip().strip('"')
            continue
        key, _, value = line.partition(":")
        value = value.strip()
        if value:
            data[key.strip()] = value.strip('"')
            current = None
        else:
            current = {}
            data[key.strip()] = current
    return data, text[end + 5 :]


def main() -> int:
    errors: list[str] = []
    skills = sorted(p for p in Path("skills").iterdir() if p.is_dir())
    if not skills:
        errors.append("no skills found")
    versions: set[str] = set()
    sources: set[tuple[str, str]] = set()
    for skill in skills:
        path = skill / "SKILL.md"
        if not path.is_file():
            errors.append(f"{skill}: SKILL.md missing")
            continue
        try:
            meta, body = frontmatter(path.read_text(encoding="utf-8"))
        except ValueError as exc:
            errors.append(f"{path}: {exc}")
            continue
        name = str(meta.get("name", ""))
        if not (1 <= len(name) <= 64 and NAME_RE.match(name)):
            errors.append(f"{path}: invalid name {name!r}")
        if name != skill.name:
            errors.append(f"{path}: name {name!r} differs from directory {skill.name!r}")
        description = str(meta.get("description", ""))
        if not 1 <= len(description) <= DESCRIPTION_MAX:
            errors.append(f"{path}: description has {len(description)} characters (1 to {DESCRIPTION_MAX})")
        if "Not for" not in description:
            errors.append(f"{path}: description has no 'Not for' clause naming the other skill")
        text = path.read_text(encoding="utf-8")
        if len(text) > SKILL_MAX:
            errors.append(f"{path}: {len(text)} characters (at most {SKILL_MAX}: move steps to a references/workflow-*.md file)")
        for match in CORRECTION_RE.finditer(text):
            errors.append(f"{path}: correction text {match.group(0)!r}. Fix the website page instead")
        if meta.get("license") != "MIT":
            errors.append(f"{path}: license must be MIT")
        compatibility = meta.get("compatibility")
        if compatibility is not None and not 1 <= len(str(compatibility)) <= 500:
            errors.append(f"{path}: compatibility must be 1 to 500 characters")
        metadata = meta.get("metadata")
        version = metadata.get("evtivity-version", "") if isinstance(metadata, dict) else ""
        if not VERSION_RE.match(version):
            errors.append(f"{path}: metadata evtivity-version {version!r} is not X.Y.Z")
        versions.add(version)
        release = metadata.get("evtivity-release", "") if isinstance(metadata, dict) else ""
        commit = metadata.get("evtivity-commit", "") if isinstance(metadata, dict) else ""
        if not RELEASE_RE.match(release):
            errors.append(f"{path}: metadata evtivity-release {release!r} is not a CSMS release tag")
        elif release[1:].split("-")[0] != version:
            errors.append(f"{path}: evtivity-release {release} is not of evtivity-version {version}")
        if not COMMIT_RE.match(commit):
            errors.append(f"{path}: metadata evtivity-commit {commit!r} is not a 40-hex commit")
        sources.add((release, commit))
        lines = body.count("\n")
        if lines >= 500:
            errors.append(f"{path}: body has {lines} lines (under 500)")
        for ref in sorted(set(REF_RE.findall(body) + SIBLING_RE.findall(body))):
            if not (skill / ref).exists():
                errors.append(f"{path}: references missing file {ref}")
        for sub in skill.iterdir():
            if sub.is_dir() and sub.name not in {"scripts", "references", "assets"}:
                errors.append(f"{skill}: unexpected directory {sub.name}")
            if sub.is_dir():
                for nested in sub.iterdir():
                    if nested.is_dir():
                        errors.append(f"{nested}: keep files one level deep")
    if len(versions) > 1:
        errors.append(f"skills target different versions: {sorted(versions)}")
    if len(sources) > 1:
        errors.append(f"skills record different CSMS releases: {sorted(sources)}")

    marketplace = json.loads(Path(".claude-plugin/marketplace.json").read_text(encoding="utf-8"))
    listed = {
        Path(s).name
        for plugin in marketplace.get("plugins", [])
        for s in plugin.get("skills", [])
    }
    for name in sorted(listed):
        if not (Path("skills") / name / "SKILL.md").is_file():
            errors.append(f".claude-plugin/marketplace.json: lists missing skill {name}")

    coverage = json.loads(Path("scripts/coverage.json").read_text(encoding="utf-8"))
    marker = "Generated from https://www.evtivity.com/docs/"
    for skill in skills:
        refs = skill / "references"
        generated = set()
        if refs.is_dir():
            for f in refs.glob("*.md"):
                if f.read_text(encoding="utf-8").startswith(marker):
                    generated.add(f.name)
        expected = {"-".join(p.split("/")[1:]) + ".md" for p in coverage.get(skill.name, [])}
        for name in sorted(expected - generated):
            errors.append(f"{skill}: references/{name} missing (run scripts/generate-references.mjs)")
        for name in sorted(generated - expected):
            errors.append(f"{skill}: references/{name} is not in scripts/coverage.json")
        body = (skill / "SKILL.md").read_text(encoding="utf-8")
        for f in sorted(refs.glob("*.md")) if refs.is_dir() else []:
            text = f.read_text(encoding="utf-8")
            if HAND_WRITTEN not in text[:600]:
                continue
            if f"references/{f.name}" not in body:
                errors.append(f"{skill}/SKILL.md: does not link the hand-written references/{f.name}")
            for ref in sorted(set(REF_RE.findall(text) + SIBLING_RE.findall(text))):
                if not (skill / ref).exists():
                    errors.append(f"{f}: references missing file {ref}")
            for match in CORRECTION_RE.finditer(text):
                errors.append(f"{f}: correction text {match.group(0)!r}. Fix the website page instead")
        index = refs / "index.md"
        indexed: set[str] = set()
        if index.is_file():
            indexed = set(INDEX_LINE_RE.findall(index.read_text(encoding="utf-8")))
            if "references/index.md" not in body:
                errors.append(f"{skill}/SKILL.md: does not link references/index.md")
            for name in sorted(indexed - expected):
                errors.append(f"{index}: lists {name}, which is not in scripts/coverage.json")
        elif expected:
            errors.append(f"{index} missing (run scripts/generate-references.mjs)")
        for name in sorted(expected - indexed):
            if f"references/{name}" not in body:
                errors.append(f"{skill}: references/{name} is neither in SKILL.md nor in references/index.md")
    for name in coverage:
        if not (Path("skills") / name).is_dir():
            errors.append(f"scripts/coverage.json: unknown skill {name}")
    readme = Path("README.md").read_text(encoding="utf-8")
    for skill in skills:
        if skill.name not in listed:
            errors.append(f".claude-plugin/marketplace.json: {skill.name} not listed")
        if f"`{skill.name}`" not in readme:
            errors.append(f"README.md: {skill.name} not listed")

    for error in errors:
        print(f"ERROR {error}")
    if errors:
        return 1
    print(f"{len(skills)} skills OK (evtivity-version {versions.pop() if versions else '?'})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
