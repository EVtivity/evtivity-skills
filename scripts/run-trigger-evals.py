#!/usr/bin/env python3
"""Test every skill with a real agent: does it pick the right skill, and is its answer right?

check-triggers.py compares words only. This script runs Claude Code once per prompt, in an
empty project that holds nothing but the skills, as after an install. scripts/trigger-evals.json
holds two lists:
- evals: the agent must load the skill in `expect` first. The run stops there.
- answers: the agent must load the skill and give an answer that holds every fact in `facts`.
  Each fact must also be in that skill's files, so a changed document shows up here first.
Every skill needs at least one prompt in each list.

The agent can load skills and, for an answer, read and search files in that project. It cannot
run commands or change files, so no prompt can touch a stack on this computer.

It needs Claude Code, signed in, and uses that account: one short run per prompt. CI only
runs its tests (run-trigger-evals.test.sh), with a fake agent.

Usage: python3 scripts/run-trigger-evals.py [options]
  --only LIST    only `triggers` (the evals list) or only `answers`
  --checkout     run in a full copy of this checkout (AGENTS.md included), not an install
  --skill NAME   only the prompts of this skill (repeat for more)
  --runs N       ask every prompt N times (default 1); one wrong run fails the prompt
  --jobs N       prompts at the same time (default 4)
  --model NAME   a model other than the account's default
  --timeout SEC  limit of one run (default 180)
Exit code: 0 every prompt passed, 1 a wrong skill or answer, 2 the test could not run.
CLAUDE_BIN names another claude executable.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NONE = "no skill"


class AgentError(Exception):
    """The agent did not run (not installed, not signed in, a limit, a timeout)."""


def find_claude() -> str:
    named = os.environ.get("CLAUDE_BIN")
    local = Path.home() / ".local/bin/claude"
    found = named or shutil.which("claude") or (str(local) if local.exists() else None)
    if not found:
        raise AgentError("Claude Code is not installed: https://code.claude.com/docs/en/setup")
    return found


def picked_skill(message: dict) -> str | None:
    """The skill a stream-json line loads, without the plugin prefix."""
    if message.get("type") != "assistant":
        return None
    for block in message["message"]["content"]:
        if block.get("type") == "tool_use" and block.get("name") == "Skill":
            name = block["input"].get("skill") or block["input"].get("command") or ""
            return name.split(":")[-1]
    return None


def plain(text: str) -> str:
    """Lowercase without spaces and Markdown marks, so `4000 0000` equals `40000000`."""
    return re.sub(r"[\s`*]", "", text).lower()


def list_problems(data: dict) -> list[str]:
    """Skills without a prompt in a list, and facts their skill does not state."""
    problems = []
    skills = sorted(p.parent.name for p in (ROOT / "skills").glob("*/SKILL.md"))
    for name in ("evals", "answers"):
        covered = {item["expect"] for item in data[name]}
        problems += [f"{skill} has no prompt in `{name}`" for skill in skills if skill not in covered]
        problems += [f"{skill} in `{name}` is not a skill" for skill in covered - set(skills)]
    for item in data["answers"]:
        files = sorted((ROOT / "skills" / item["expect"]).rglob("*.md"))
        text = plain("\n".join(f.read_text() for f in files))
        problems += [
            f"{item['expect']} no longer states {fact!r}: check the answer to {item['prompt']!r}"
            for fact in item["facts"]
            if plain(fact) not in text
        ]
    return problems


def problem_of(item: dict, skill: str, answer: str) -> str | None:
    """What is wrong with one run, or None."""
    if skill != item["expect"]:
        return f"expected {item['expect']}, got {skill}"
    missing = [fact for fact in item.get("facts", []) if plain(fact) not in plain(answer)]
    if missing:
        return f"the answer lacks {', '.join(missing)}: {' '.join(answer.split())[:300]}"
    return None


def ask(
    claude: str, project: str, prompt: str, answer: bool, model: str | None, timeout: int
) -> tuple[str, str]:
    """The first skill the agent loads (or NONE) and, with `answer`, its final text."""
    tools = "Skill,Read,Grep,Glob" if answer else "Skill"
    command = [claude, "-p", prompt, "--output-format", "stream-json", "--verbose"]
    command += ["--tools", tools, "--allowedTools", "Skill"]
    # No personal skills, settings, plugins or MCP servers: only the project's skills.
    command += ["--setting-sources", "project", "--strict-mcp-config", "--no-session-persistence"]
    if model:
        command += ["--model", model]
    env = {k: v for k, v in os.environ.items() if k != "CLAUDECODE"}
    with tempfile.TemporaryFile("w+") as errors:
        process = subprocess.Popen(
            command, cwd=project, env=env, text=True, stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE, stderr=errors, start_new_session=True,
        )
        timed_out = threading.Event()

        def stop() -> None:
            try:
                os.killpg(process.pid, signal.SIGTERM)
            except (ProcessLookupError, PermissionError):  # it ended already
                pass

        def expire() -> None:
            timed_out.set()
            stop()

        timer = threading.Timer(timeout, expire)
        timer.start()
        first = NONE
        try:
            assert process.stdout is not None
            for line in process.stdout:
                try:
                    message = json.loads(line)
                except json.JSONDecodeError:
                    continue
                skill = picked_skill(message)
                if skill is not None and first == NONE:
                    first = skill
                    if not answer:
                        return first, ""
                if message.get("type") == "result":
                    if message.get("is_error"):
                        raise AgentError(str(message.get("result") or message.get("subtype")))
                    return first, str(message.get("result") or "")
        finally:
            timer.cancel()
            stop()
            process.stdout.close()
            process.wait()
        if timed_out.is_set():
            raise AgentError(f"no answer in {timeout} seconds")
        errors.seek(0)
        raise AgentError(errors.read().strip()[-300:] or f"exit code {process.returncode}")


def main() -> int:
    parser = argparse.ArgumentParser(add_help=False)
    parser.add_argument("-h", "--help", action="store_true")
    parser.add_argument("--only", choices=["triggers", "answers"])
    parser.add_argument("--checkout", action="store_true")
    parser.add_argument("--skill", action="append", default=[])
    parser.add_argument("--runs", type=int, default=1)
    parser.add_argument("--jobs", type=int, default=4)
    parser.add_argument("--model")
    parser.add_argument("--timeout", type=int, default=180)
    args = parser.parse_args()
    if args.help:
        print(__doc__)
        return 0
    if args.runs < 1 or args.jobs < 1:
        parser.error("--runs and --jobs are at least 1")

    data = json.loads((ROOT / "scripts/trigger-evals.json").read_text())
    problems = list_problems(data)
    if problems:
        print("Fix scripts/trigger-evals.json:\n  " + "\n  ".join(problems), file=sys.stderr)
        return 2
    evals = [] if args.only == "answers" else list(data["evals"])
    evals += [] if args.only == "triggers" else data["answers"]
    if args.skill:
        evals = [e for e in evals if e["expect"] in args.skill]
    if not evals:
        print("No prompt for the skills named with --skill.", file=sys.stderr)
        return 2

    with tempfile.TemporaryDirectory(prefix="evtivity-skill-evals-") as project:
        if args.checkout:
            shutil.copytree(
                ROOT, project, symlinks=True, dirs_exist_ok=True,
                ignore=shutil.ignore_patterns(".git", "node_modules"),
            )
        else:
            shutil.copytree(ROOT / "skills", Path(project) / ".claude/skills")
        try:
            claude = find_claude()

            def run(item: dict) -> str | None:
                skill, text = ask(
                    claude, project, item["prompt"], "facts" in item, args.model, args.timeout
                )
                return problem_of(item, skill, text)

            # The first prompt alone: a missing sign-in then fails once, not for every prompt.
            work = [e for e in evals for _ in range(args.runs)]
            results = [run(work[0])]
            pool = ThreadPoolExecutor(max_workers=args.jobs)
            try:
                results += pool.map(run, work[1:])
            finally:
                pool.shutdown(cancel_futures=True)
        except (AgentError, OSError) as error:
            print(f"The agent could not run: {error}", file=sys.stderr)
            return 2

    failed = 0
    for index, item in enumerate(evals):
        wrong = [w for w in results[index * args.runs : (index + 1) * args.runs] if w]
        failed += bool(wrong)
        kind = "answer " if "facts" in item else "trigger"
        if wrong:
            print(f"FAIL {kind} {item['prompt']}")
            for reason in dict.fromkeys(wrong):
                print(f"     {wrong.count(reason)} of {args.runs}: {reason}")
        else:
            print(f"ok   {kind} {item['prompt']} -> {item['expect']}")
    skills = len({item["expect"] for item in evals})
    print(f"{len(evals) - failed} of {len(evals)} prompts passed, {skills} skills tested")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
