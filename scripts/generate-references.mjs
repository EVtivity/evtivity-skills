#!/usr/bin/env node
// Generate skills/<skill>/references/<page>.md from the EVtivity website docs (MDX).
//
// The website docs are the single source of truth. Every page under
// app/content/docs/en/<section>/ lands in the skill mapped to its section in
// scripts/sections.json, plus any extra pages listed there. Also writes
// scripts/coverage.json and scripts/references-source.json (the website commit
// of every reference). A reference file is rewritten only when its content
// changes, so a website commit that leaves a page alone leaves its reference alone.
// Each skill also gets references/index.md: one line per page (file, title,
// description) in website menu order. It is no page and not in coverage.json.
//
// Usage: node scripts/generate-references.mjs --website <dir> [--commit <sha>]
//   --website  a checkout (or exported tree) of the website repository
//   --commit   the website commit the tree comes from (default: git HEAD of <dir>)
//
// No dependencies: the MDX on the website uses a small set of components, and
// the converter fails on any component it does not know, so a new one cannot
// slip through unconverted.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE = 'https://www.evtivity.com';
const MARKER = 'Generated from https://www.evtivity.com/docs/';

// ------------------------------------------------------------------ converter

const KNOWN_BLOCKS = new Set([
  'Callout',
  'Steps',
  'Step',
  'Tabs',
  'Tab',
  'CodeBlock',
  'DecisionFlow',
  'FlowCheck',
  'FlowNote',
]);
const OCTT = new Set([
  'OcttSummary',
  'OcttModuleSummary',
  'OcttProfileSummary',
  'OcttResults',
  'OcttNotApplicable',
  'OcttPics',
  'OcttResultsDate',
]);
const LC = new Set([
  'LcConformanceSummary',
  'LcConformanceResults',
  'LcRequirementMatrix',
  'LcPartlyMet',
  'LcImplementationStatement',
]);

/** Parse `key="value"` and `key='value'` attributes of a JSX tag. */
export function parseAttrs(text) {
  const attrs = {};
  for (const m of text.matchAll(/([A-Za-z_][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["']([^"']*)["']\s*\})/g)) {
    attrs[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return attrs;
}

/** Split frontmatter from the body. Supports `key: value` lines with optional quotes. */
export function splitFrontmatter(source) {
  const text = source.replace(/\r\n/g, '\n');
  if (!text.startsWith('---\n')) return { meta: {}, body: text };
  const end = text.indexOf('\n---', 4);
  if (end === -1) throw new Error('unterminated frontmatter');
  const meta = {};
  for (const line of text.slice(4, end).split('\n')) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1);
    meta[m[1]] = value;
  }
  const rest = text.slice(end + 4).replace(/^[^\n]*\n/, '');
  return { meta, body: rest };
}

/** Rewrite root-relative links and images to absolute website URLs. */
export function absolutizeLinks(line) {
  return line
    .replace(/(\]\()\/(?!\/)/g, `$1${SITE}/`)
    .replace(/(\bsrc=")\/(?!\/)/g, `$1${SITE}/`)
    .replace(/(\bhref=")\/(?!\/)/g, `$1${SITE}/`);
}

/** Decode the HTML entities the MDX uses for quotes. Leaves &lt; &gt; &amp; alone. */
export function decodeEntities(line) {
  return line.replace(/&#39;|&apos;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&#123;/g, '{').replace(/&#125;/g, '}');
}

/** Apply inline rewrites outside inline code spans. */
function rewriteInline(line) {
  return line
    .split(/(`+[^`]*`+)/)
    .map((part, i) => (i % 2 === 1 ? part : decodeEntities(absolutizeLinks(part))))
    .join('');
}

function indent(lines, prefix) {
  return lines.map((l) => (l.trim() === '' ? prefix.trimEnd() : prefix + l));
}

/**
 * Convert MDX body text to Markdown. `octt` renders the OCTT result components
 * (pass null when a page uses none), `lc` the Local Controller conformance components, and
 * `readContent` returns the text of an MDX file a page imports from `~/content/`, which is
 * converted in place of its component. Throws on an unknown component.
 */
export function convertMdx(body, { page = '', octt = null, lc = null, readContent = null } = {}) {
  const lines = body.split('\n');
  const out = [];
  // Stack of open block components: { name, attrs, lines }
  const stack = [];
  let fence = null;
  // Component name to file, for MDX text a page imports from ~/content/.
  const imported = new Map();

  const emit = (line) => {
    if (stack.length > 0) stack[stack.length - 1].lines.push(line);
    else out.push(line);
  };

  const closeBlock = (name) => {
    const block = stack.pop();
    if (!block || block.name !== name) {
      throw new Error(`${page}: </${name}> without a matching <${name}>`);
    }
    const inner = trimBlank(block.lines);
    let rendered;
    switch (name) {
      case 'Callout': {
        const type = block.attrs.type ?? 'note';
        const label = block.attrs.title ?? type.charAt(0).toUpperCase() + type.slice(1);
        rendered = ['', `> **${label}:**`, '>', ...indent(inner, '> '), ''];
        break;
      }
      case 'CodeBlock': {
        const lang = block.attrs.language ?? '';
        rendered = ['', '```' + lang, ...inner, '```', ''];
        break;
      }
      case 'Step': {
        if (stack.length === 0 || stack[stack.length - 1].name !== 'Steps') {
          throw new Error(`${page}: <Step> outside <Steps>`);
        }
        rendered = [{ step: inner, title: block.attrs.title ?? null }];
        break;
      }
      case 'Steps': {
        let n = 0;
        rendered = [''];
        for (const item of block.lines) {
          if (typeof item === 'object' && item !== null && 'step' in item) {
            n += 1;
            const content = [...item.step];
            let title = item.title;
            if (!title && content.length > 0 && /^#{2,6}\s+/.test(content[0])) {
              title = content.shift().replace(/^#{2,6}\s+/, '');
            }
            const rest = trimBlank(content);
            const head = `${n}. ${title ? `**${title}**` : (rest.shift() ?? '')}`;
            rendered.push(head);
            if (rest.length > 0) rendered.push('', ...indent(rest, '   '));
            rendered.push('');
          } else if (typeof item === 'string' && item.trim() !== '') {
            rendered.push(item);
          }
        }
        break;
      }
      case 'Tab': {
        const title = block.attrs.title ?? block.attrs.label ?? block.attrs.value ?? 'Tab';
        rendered = ['', `#### ${title}`, '', ...inner, ''];
        break;
      }
      case 'Tabs': {
        rendered = ['', ...inner, ''];
        break;
      }
      case 'FlowNote': {
        if (stack.length === 0 || stack[stack.length - 1].name !== 'DecisionFlow') {
          throw new Error(`${page}: <FlowNote> outside <DecisionFlow>`);
        }
        rendered = [{ flowNote: inner.map((l) => l.trim()).join(' ') }];
        break;
      }
      case 'DecisionFlow':
        rendered = renderDecisionFlow(block, page);
        break;
      default:
        throw new Error(`${page}: unknown block <${name}>`);
    }
    for (const r of rendered) emit(r);
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    // Code fences pass through untouched.
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fence) {
      emit(raw);
      if (fenceMatch && trimmed.startsWith(fence) && trimmed.replace(/[`~]/g, '') === '') fence = null;
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1];
      emit(raw);
      continue;
    }

    const content = trimmed.match(/^import (\w+) from ["']~\/content\/([^"']+\.mdx)["'];?$/);
    if (content) imported.set(content[1], content[2]);
    // MDX imports and exports at the top level.
    if (/^(import|export)\s/.test(trimmed) && stack.length === 0) continue;
    // JSX comments.
    if (/^\{\/\*.*\*\/\}$/.test(trimmed)) continue;
    // Empty HTML anchors such as <a id="x"></a>.
    if (/^<a\s+(id|name)="[^"]*"\s*>\s*<\/a>$/.test(trimmed)) continue;

    // Closing tag of a block component.
    const close = trimmed.match(/^<\/([A-Z][A-Za-z]*)>$/);
    if (close) {
      closeBlock(close[1]);
      continue;
    }

    // <Diagram> spans several lines and closes itself with "/>" on its own line.
    if (trimmed === '<Diagram') {
      const end = lines.findIndex((l, n) => n > i && l.trim() === '/>');
      if (end === -1) throw new Error(`${page}: <Diagram> is not closed`);
      for (const l of renderDiagram(lines.slice(i + 1, end), page)) emit(l);
      i = end;
      continue;
    }

    // Opening tag on its own line, or a self-closing component.
    const open = trimmed.match(/^<([A-Z][A-Za-z]*)\b([^>]*?)(\/?)>(.*)$/);
    if (open) {
      const [, name, attrText, selfClose, after] = open;
      const attrs = parseAttrs(attrText);
      if (OCTT.has(name)) {
        if (!selfClose) throw new Error(`${page}: <${name}> must be self-closing`);
        if (!octt) throw new Error(`${page}: <${name}> needs the OCTT results data`);
        for (const l of renderOctt(name, attrs, octt)) emit(l);
        continue;
      }
      if (LC.has(name)) {
        if (!selfClose) throw new Error(`${page}: <${name}> must be self-closing`);
        if (!lc) throw new Error(`${page}: <${name}> needs the Local Controller conformance data`);
        for (const l of renderLc(name, attrs, lc)) emit(l);
        continue;
      }
      if (selfClose && imported.has(name)) {
        const file = imported.get(name);
        if (!readContent) throw new Error(`${page}: <${name}> needs ${file}`);
        for (const l of convertMdx(readContent(file), { page: file }).split('\n')) emit(l);
        continue;
      }
      if (!KNOWN_BLOCKS.has(name)) throw new Error(`${page}: unknown component <${name}>`);
      if (name === 'FlowCheck') {
        if (!selfClose) throw new Error(`${page}: <FlowCheck> must be self-closing`);
        if (stack.length === 0 || stack[stack.length - 1].name !== 'DecisionFlow') {
          throw new Error(`${page}: <FlowCheck> outside <DecisionFlow>`);
        }
        emit({ flowCheck: attrs });
        continue;
      }
      if (selfClose) continue;
      stack.push({ name, attrs, lines: [] });
      // Content on the same line as the opening tag, and possibly its closing tag.
      const sameLineClose = after.match(/^(.*)<\/([A-Z][A-Za-z]*)>\s*$/);
      if (sameLineClose) {
        if (sameLineClose[1].trim()) emit(rewriteInline(sameLineClose[1].trim()));
        closeBlock(sameLineClose[2]);
      } else if (after.trim()) {
        emit(rewriteInline(after.trim()));
      }
      continue;
    }

    // Any other capitalized JSX tag at the start of a line is unknown.
    if (/^<[A-Z]/.test(trimmed)) throw new Error(`${page}: unknown component in "${trimmed}"`);

    emit(rewriteInline(raw));
  }
  if (fence) throw new Error(`${page}: unterminated code fence`);
  if (stack.length > 0) throw new Error(`${page}: <${stack[stack.length - 1].name}> is not closed`);
  return collapseBlank(out).join('\n').trim() + '\n';
}

/**
 * A decision flow (title, start, checks in order, end) as a numbered list: each
 * check names its question and what applies on yes; a no goes to the next check,
 * and the end applies when no check matched. Flow notes follow as a list.
 */
function renderDecisionFlow(block, page) {
  const { title, start, end, endBadge } = block.attrs;
  const yes = block.attrs.yesLabel ?? 'Yes';
  const checks = block.lines.filter((l) => typeof l === 'object' && l !== null && 'flowCheck' in l);
  const notes = block.lines.filter((l) => typeof l === 'object' && l !== null && 'flowNote' in l);
  const text = block.lines.filter((l) => typeof l === 'string' && l.trim() !== '');
  if (text.length > 0) throw new Error(`${page}: text inside <DecisionFlow> outside a <FlowNote>`);
  if (checks.length === 0) throw new Error(`${page}: <DecisionFlow> without a <FlowCheck>`);
  const out = [''];
  if (title) out.push(`**${title}**`, '');
  let n = 0;
  if (start) out.push(`${++n}. ${start}.`);
  for (const { flowCheck: c } of checks) {
    const badge = c.badge ? `${c.badge}: ` : '';
    const note = c.note ? ` (${c.note})` : '';
    out.push(`${++n}. ${badge}${c.question ?? ''} ${yes}: ${c.result ?? ''}${note}.`);
  }
  if (end) out.push(`${++n}. Otherwise: ${end}${endBadge ? ` (${endBadge})` : ''}.`);
  if (notes.length > 0) out.push('', ...notes.map(({ flowNote }) => `- ${flowNote}`));
  out.push('');
  return out;
}

/** A diagram (title, boxes, connections, one per line in the MDX) as two lists. */
function renderDiagram(lines, page) {
  const text = (line, key) => line.match(new RegExp(`\\b${key}: "([^"]*)"`))?.[1];
  const title = lines.map((l) => l.trim().match(/^title="([^"]*)"$/)?.[1]).find(Boolean);
  const names = new Map();
  const boxes = [];
  const connections = [];
  for (const line of lines) {
    const id = text(line, 'id');
    const from = text(line, 'from');
    if (id) {
      const note = text(line, 'note');
      names.set(id, text(line, 'title') ?? id);
      boxes.push(`- ${names.get(id)}${note ? `: ${note}` : ''}`);
    } else if (from) {
      const to = text(line, 'to') ?? '';
      if (!names.has(from) || !names.has(to)) throw new Error(`${page}: <Diagram> has no box for ${from} -> ${to}`);
      const label = text(line, 'label');
      const arrow = /\bboth: true\b/.test(line) ? '<->' : '->';
      connections.push(`- ${names.get(from)} ${arrow} ${names.get(to)}${label ? ` (${label})` : ''}`);
    }
  }
  if (!title || boxes.length === 0) throw new Error(`${page}: <Diagram> without a title or boxes`);
  const out = ['', `**${title}**`, '', ...boxes, ''];
  if (connections.length > 0) out.push('Connections:', '', ...connections, '');
  return out;
}

function trimBlank(lines) {
  const copy = lines.filter((l) => typeof l === 'string');
  while (copy.length > 0 && copy[0].trim() === '') copy.shift();
  while (copy.length > 0 && copy[copy.length - 1].trim() === '') copy.pop();
  return copy;
}

function collapseBlank(lines) {
  const out = [];
  for (const l of lines) {
    if (l.trim() === '' && out.length > 0 && out[out.length - 1].trim() === '') continue;
    out.push(l.trim() === '' ? '' : l.replace(/\s+$/, ''));
  }
  return out;
}

// ------------------------------------------------------------------ OCTT components

const STATUS_ORDER = ['passed', 'notApplicable', 'pending', 'failed', 'error', 'skipped'];
const SUITE_PAGES = {
  'csms-ocpp2.1': '/docs/conformance/csms-ocpp21',
  'csms-ocpp2.0.1': '/docs/conformance/csms-ocpp201',
  'csms-ocpp1.6': '/docs/conformance/csms-ocpp16',
  'cs-ocpp2.1': '/docs/conformance/charging-station-ocpp21',
  'cs-ocpp2.0.1': '/docs/conformance/charging-station-ocpp201',
  'cs-ocpp1.6': '/docs/conformance/charging-station-ocpp16',
};
const VERSION_LABELS = { 'ocpp2.1': 'OCPP 2.1', 'ocpp2.0.1': 'OCPP 2.0.1', 'ocpp1.6': 'OCPP 1.6' };

function cell(text) {
  return String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function table(head, rows) {
  return [
    '',
    `| ${head.map(cell).join(' | ')} |`,
    `|${head.map(() => '---').join('|')}|`,
    ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
    '',
  ];
}

function counts(tests) {
  const c = { passed: 0, failed: 0, skipped: 0, error: 0, notApplicable: 0, pending: 0 };
  for (const t of tests) c[t.status] = (c[t.status] ?? 0) + 1;
  return c;
}

/** Render one OCTT component as Markdown, mirroring the website component. */
export function renderOctt(name, attrs, { data, labels }) {
  const L = labels;
  const status = (s) => L.status[s] ?? s;
  const suite = (version, sut) => data.suites.find((s) => s.version === version && s.sut === sut);
  const modules = (version, sut) => suite(version, sut)?.modules ?? [];
  const tests = (version, sut) => modules(version, sut).flatMap((m) => m.tests);
  const { version, sut } = attrs;
  switch (name) {
    case 'OcttSummary':
      return table(
        [L.sut, L.version, L.total, status('passed'), status('notApplicable'), status('pending')],
        data.suites.map((s) => {
          const c = counts(tests(s.version, s.sut));
          const total = Object.values(c).reduce((a, b) => a + b, 0);
          const label = s.sut === 'csms' ? L.sutCsms : L.sutCs;
          return [
            `[${label}](${SITE}${SUITE_PAGES[`${s.sut}-${s.version}`]})`,
            VERSION_LABELS[s.version] ?? s.version,
            total,
            c.passed,
            c.notApplicable,
            c.pending + c.failed + c.error + c.skipped,
          ];
        }),
      );
    case 'OcttModuleSummary': {
      const mods = modules(version, sut);
      const all = mods.flatMap((m) => m.tests);
      const totals = counts(all);
      const shown = STATUS_ORDER.filter((s) => totals[s] > 0);
      return table(
        [L.module, L.total, ...shown.map(status)],
        [
          ...mods.map((m) => {
            const c = counts(m.tests);
            return [m.label, m.tests.length, ...shown.map((s) => c[s])];
          }),
          [`**${L.total}**`, `**${all.length}**`, ...shown.map((s) => `**${totals[s]}**`)],
        ],
      );
    }
    case 'OcttProfileSummary': {
      const rows = suite(version, sut)?.profileSummary ?? [];
      const shown = STATUS_ORDER.filter((s) => rows.some((r) => (r.counts[s] ?? 0) > 0));
      return table(
        [L.profile, L.requirement, L.total, ...shown.map(status)],
        rows.map((r) => [
          r.profile == null ? L.informative : (L.profiles?.[r.profile] ?? r.profile),
          r.requirement == null ? '-' : (L[r.requirement] ?? r.requirement),
          r.total,
          ...shown.map((s) => r.counts[s] ?? 0),
        ]),
      );
    }
    case 'OcttResults': {
      const out = [];
      for (const m of modules(version, sut)) {
        const count = m.tests.length;
        const countText = (count === 1 ? L.testCount_one : L.testCount_other).replace('{{count}}', count);
        out.push('', `### ${m.label}`, '', countText);
        out.push(
          ...table(
            [L.testId, L.name, L.statusLabel],
            m.tests.map((t) => [
              t.id,
              t.notApplicable ? `${t.name} (${t.notApplicable.reason})` : t.name,
              status(t.status),
            ]),
          ),
        );
      }
      return out;
    }
    case 'OcttNotApplicable': {
      const na = tests(version, sut).filter((t) => t.status === 'notApplicable');
      if (na.length === 0) return ['', L.noneNotApplicable, ''];
      return table(
        [L.testId, L.name, L.reason],
        na.map((t) => [t.id, t.name, t.notApplicable?.reason ?? '']),
      );
    }
    case 'OcttPics':
      return table(
        [L.picsItem, L.supported, L.description],
        (data.pics[version] ?? []).map((p) => [
          p.id,
          p.supported ? L.yes : L.no,
          p.reason ? `${p.description} (${L.reason}: ${p.reason})` : p.description,
        ]),
      );
    case 'OcttResultsDate': {
      const date = suite(version, sut)?.runDate;
      return date ? ['', L.resultsAsOf.replace('{{date}}', date), ''] : [];
    }
    default:
      throw new Error(`unknown OCTT component ${name}`);
  }
}

// ------------------------------------------------------------------ Local Controller conformance

/** Render one Local Controller conformance component as Markdown, mirroring the website component. */
export function renderLc(name, attrs, { data, labels: L, octt: O }) {
  const modes = ['evtivity', 'universal'];
  const { results } = data;
  const note = (mode) =>
    results === null
      ? ['', L.noResults, '']
      : [
          '',
          L.resultsOf.replace('{{tag}}', results.tag).replace('{{date}}', results.modes[mode].runDate),
          '',
        ];
  switch (name) {
    case 'LcConformanceSummary': {
      const tests = data.modules.flatMap((m) => m.tests).filter((t) => t.extension !== true);
      const head = results === null ? [L.applies] : [O.status.passed];
      if (results !== null) head.push(O.status.pending, O.status.failed);
      return [
        ...note('evtivity'),
        ...table(
          [L.mode, O.total, O.status.notApplicable, ...head],
          modes.map((mode) => {
            const na = tests.filter((t) => t.notApplicable[mode]).length;
            if (results === null) return [L.modes[mode], tests.length, na, tests.length - na];
            const c = counts(tests.map((t) => results.modes[mode].tests[t.id]));
            return [L.modes[mode], tests.length, c.notApplicable, c.passed, c.pending, c.failed];
          }),
        ),
      ];
    }
    case 'LcConformanceResults': {
      const { mode } = attrs;
      const versions = ['2.1', '2.0.1', '1.6'];
      const out = note(mode);
      for (const m of data.modules) {
        out.push('', `### ${m.label}`);
        out.push(
          ...table(
            [
              O.testId,
              O.name,
              ...(results === null ? [O.statusLabel] : ['OCPP 2.1', 'OCPP 2.0.1', L.version16]),
            ],
            m.tests.map((t) => {
              const na = t.notApplicable[mode];
              const notes = [na && `${na.item}: ${na.reason}`, t.extension && L.extension].filter(Boolean);
              const text = notes.length > 0 ? `${t.name} (${notes.join(' ')})` : t.name;
              if (results === null) return [t.id, text, na ? O.status.notApplicable : L.applies];
              const run = results.modes[mode].tests[t.id].versions;
              return [
                t.id,
                text,
                ...versions.map((v) => (na ? O.status.notApplicable : (O.status[run[v]] ?? '-'))),
              ];
            }),
          ),
        );
      }
      return out;
    }
    case 'LcRequirementMatrix': {
      const state = (r, mode) => {
        const value = r.applicability[mode];
        if (value === 'noDuty') return L.noDuty;
        if (/^IS-\d+$/.test(value)) return `${O.status.notApplicable} (${value})`;
        const status =
          O.status[results?.modes[mode].requirements[r.id]] ??
          (r.partlyMet?.includes(mode) ? O.status.partlyMet : null);
        if (value === 'applies') return status ?? L.applies;
        const depends = value.match(/^per (IS-\d+)$/);
        const text = depends ? L.dependsOn.replace('{{item}}', depends[1]) : value;
        return status ? `${status} (${text})` : text;
      };
      return [
        ...note('evtivity'),
        ...table(
          [L.requirement, L.where, L.kind, L.cases, ...modes.map((mode) => L.modes[mode])],
          data.requirements.map((r) => [
            r.id,
            r.where,
            r.kind,
            r.cases,
            ...modes.map((mode) => state(r, mode)),
          ]),
        ),
      ];
    }
    case 'LcPartlyMet':
      return table(
        [L.requirement, L.reason],
        data.partlyMet.map((p) => [p.requirements.join(', '), p.reason]),
      );
    case 'LcImplementationStatement':
      return table(
        ['Id', L.item, ...modes.map((mode) => L.modes[mode])],
        data.statement.map((s) => [s.id, s.item, ...modes.map((mode) => s[mode])]),
      );
    default:
      throw new Error(`unknown Local Controller component ${name}`);
  }
}

// ------------------------------------------------------------------ page rendering

/** Reference file name for a page id: csms/stations -> stations.md, mobile-app/guide/x -> guide-x.md */
export function referenceName(pageId) {
  return pageId.split('/').slice(1).join('-') + '.md';
}

// The header names the page, not the website commit: a reference changes only when its page
// content changes. scripts/references-source.json records the commit for every reference.
export function renderPage(pageId, source, { octt, lc = null, readContent = null }) {
  const { meta, body } = splitFrontmatter(source);
  const url = `${SITE}/docs/${pageId}`;
  const lines = [`Generated from ${url}. Do not edit.`, ''];
  if (meta.title) lines.push(`# ${decodeEntities(meta.title)}`, '');
  if (meta.description) lines.push(decodeEntities(meta.description), '');
  lines.push(convertMdx(body, { page: pageId, octt, lc, readContent }));
  return collapseBlank(lines.join('\n').split('\n')).join('\n').trim() + '\n';
}

export const INDEX_NAME = 'index.md';

/**
 * The skill of every page: the skill whose "pages" patterns in scripts/sections.json match it
 * (a trailing * matches the rest), else the skill of its section. A page that two skills claim and
 * a pattern that matches no page are errors, so a renamed page cannot change skills unnoticed.
 */
export function assignPages(pages, config) {
  const patterns = Object.entries(config.pages ?? {}).flatMap(([skill, list]) =>
    list.map((pattern) => ({ skill, pattern })),
  );
  const matches = (pattern, pageId) =>
    pattern.endsWith('*') ? pageId.startsWith(pattern.slice(0, -1)) : pageId === pattern;
  const unused = patterns.filter(({ pattern }) => !pages.some((p) => matches(pattern, p)));
  if (unused.length > 0) {
    throw new Error(`scripts/sections.json: no page matches ${unused.map((u) => u.pattern).join(', ')}`);
  }
  return pages.map((pageId) => {
    const skills = [...new Set(patterns.filter((p) => matches(p.pattern, pageId)).map((p) => p.skill))];
    if (skills.length > 1) throw new Error(`scripts/sections.json: ${pageId} belongs to ${skills.join(' and ')}`);
    return [pageId, skills[0] ?? config.sections[pageId.split('/')[0]]];
  });
}

/** Page ids in website menu order, read from the hrefs of app/lib/sidebar.ts. */
export function menuOrder(sidebarSource) {
  return [...sidebarSource.matchAll(/\bhref:\s*["']\/docs\/([^"'#?]+)["']/g)].map((m) => m[1]);
}

/**
 * The index of a skill: one line per page. `pages` holds { pageId, source }, `menu` the page ids in
 * menu order. A page the menu does not name comes last, sorted by id.
 */
export function renderIndex(pages, menu) {
  const rank = new Map(menu.map((pageId, i) => [pageId, i]));
  const at = (p) => rank.get(p.pageId) ?? menu.length;
  const sorted = [...pages].sort((a, b) => at(a) - at(b) || (a.pageId < b.pageId ? -1 : 1));
  const lines = sorted.map(({ pageId, source }) => {
    const { meta } = splitFrontmatter(source);
    if (!meta.title) throw new Error(`${pageId}: no title for the index`);
    const description = meta.description ? `. ${decodeEntities(meta.description)}` : '';
    return `- \`${referenceName(pageId)}\`: ${decodeEntities(meta.title)}${description}`;
  });
  return [
    `Generated from the page titles and descriptions of ${SITE}/docs. Do not edit.`,
    '',
    '# Page index',
    '',
    'Every documentation page of this skill, in website menu order. The files are in this directory.',
    '',
    ...lines,
    '',
  ].join('\n');
}

// ------------------------------------------------------------------ main

function listPages(docsRoot) {
  const pages = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.mdx')) {
        pages.push(path.relative(docsRoot, full).replace(/\\/g, '/').replace(/\.mdx$/, ''));
      }
    }
  };
  walk(docsRoot);
  return pages;
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--website' || a === '--commit') args[a.slice(2)] = argv[++i];
    else if (a === '-h' || a === '--help') args.help = true;
    else throw new Error(`unknown argument ${a}`);
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.website) {
    console.log('Usage: node scripts/generate-references.mjs --website <dir> [--commit <sha>]');
    process.exit(args.help ? 0 : 2);
  }
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const website = path.resolve(args.website);
  const docsRoot = path.join(website, 'app/content/docs/en');
  if (!fs.existsSync(docsRoot)) throw new Error(`${docsRoot} not found`);
  const commit =
    args.commit ?? execFileSync('git', ['-C', website, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error(`--commit must be a full sha, got ${commit}`);
  const shortSha = commit.slice(0, 7);

  const config = JSON.parse(fs.readFileSync(path.join(repoRoot, 'scripts/sections.json'), 'utf8'));
  const pages = listPages(docsRoot);
  const sidebarPath = path.join(website, 'app/lib/sidebar.ts');
  if (!fs.existsSync(sidebarPath)) throw new Error(`${sidebarPath} not found (the menu order of the index)`);
  const menu = menuOrder(fs.readFileSync(sidebarPath, 'utf8'));
  if (menu.length === 0) throw new Error(`${sidebarPath}: no docs pages found`);

  const sectionsSeen = [...new Set(pages.map((p) => p.split('/')[0]))];
  const unmapped = sectionsSeen.filter((s) => !(s in config.sections));
  if (unmapped.length > 0) {
    throw new Error(`website sections without a skill in scripts/sections.json: ${unmapped.join(', ')}`);
  }

  let octt = null;
  const octtPath = path.join(website, 'app/data/octt-results.json');
  const i18nPath = path.join(website, 'app/i18n/en.json');
  if (fs.existsSync(octtPath) && fs.existsSync(i18nPath)) {
    octt = {
      data: JSON.parse(fs.readFileSync(octtPath, 'utf8')),
      labels: JSON.parse(fs.readFileSync(i18nPath, 'utf8')).octt,
    };
  }
  let lc = null;
  const lcPath = path.join(website, 'app/data/lc-conformance.json');
  if (fs.existsSync(lcPath) && fs.existsSync(i18nPath)) {
    const i18n = JSON.parse(fs.readFileSync(i18nPath, 'utf8'));
    lc = {
      data: JSON.parse(fs.readFileSync(lcPath, 'utf8')),
      labels: i18n.lcConformance,
      octt: i18n.octt,
    };
  }
  const readContent = (file) => fs.readFileSync(path.join(website, 'app/content', file), 'utf8');

  const coverage = {};
  const add = (skill, pageId) => {
    coverage[skill] ??= [];
    if (!coverage[skill].includes(pageId)) coverage[skill].push(pageId);
  };
  for (const [pageId, skill] of assignPages(pages, config)) add(skill, pageId);
  for (const [skill, extra] of Object.entries(config.extraPages ?? {})) {
    for (const pageId of extra) {
      if (!pages.includes(pageId)) throw new Error(`scripts/sections.json: ${skill} lists missing page ${pageId}`);
      add(skill, pageId);
    }
  }

  let written = 0;
  let changed = 0;
  for (const [skill, skillPages] of Object.entries(coverage)) {
    const skillDir = path.join(repoRoot, 'skills', skill);
    if (!fs.existsSync(path.join(skillDir, 'SKILL.md'))) throw new Error(`skills/${skill}/SKILL.md not found`);
    const refDir = path.join(skillDir, 'references');
    fs.mkdirSync(refDir, { recursive: true });
    const keep = new Set([INDEX_NAME]);
    const indexed = [];
    const write = (name, rendered) => {
      const file = path.join(refDir, name);
      if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === rendered) return;
      fs.writeFileSync(file, rendered);
      changed += 1;
    };
    for (const pageId of skillPages) {
      const name = referenceName(pageId);
      if (keep.has(name)) throw new Error(`${skill}: two pages map to references/${name}`);
      keep.add(name);
      const source = fs.readFileSync(path.join(docsRoot, `${pageId}.mdx`), 'utf8');
      write(name, renderPage(pageId, source, { octt, lc, readContent }));
      indexed.push({ pageId, source });
      written += 1;
    }
    write(INDEX_NAME, renderIndex(indexed, menu));
    // Remove generated files of pages that no longer exist.
    for (const file of fs.readdirSync(refDir)) {
      if (keep.has(file) || !file.endsWith('.md')) continue;
      const first = fs.readFileSync(path.join(refDir, file), 'utf8').split('\n', 1)[0];
      if (first.startsWith(MARKER)) fs.rmSync(path.join(refDir, file));
    }
  }

  const sorted = Object.fromEntries(
    Object.keys(coverage)
      .sort()
      .map((k) => [k, coverage[k]]),
  );
  fs.writeFileSync(path.join(repoRoot, 'scripts/coverage.json'), JSON.stringify(sorted, null, 2) + '\n');
  fs.writeFileSync(
    path.join(repoRoot, 'scripts/references-source.json'),
    JSON.stringify({ website: 'github.com/EVtivity/evtivity.com', commit }, null, 2) + '\n',
  );
  console.log(
    `${written} references (${changed} changed) from ${pages.length} pages at website commit ${shortSha}`,
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error(`generate-references: ${err.message}`);
    process.exit(1);
  }
}
