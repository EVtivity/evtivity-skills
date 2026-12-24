// Tests for scripts/generate-references.mjs. Run: node --test scripts/
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  absolutizeLinks,
  assignPages,
  convertMdx,
  menuOrder,
  parseAttrs,
  referenceName,
  renderIndex,
  renderOctt,
  renderPage,
  splitFrontmatter,
} from './generate-references.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, 'fixtures', 'references');

const octt = {
  labels: {
    sut: 'System under test',
    sutCsms: 'CSMS',
    sutCs: 'Charging Station Simulator',
    version: 'Version',
    total: 'Total',
    module: 'Module',
    testId: 'Test ID',
    name: 'Name',
    statusLabel: 'Status',
    picsItem: 'PICS item',
    description: 'Description',
    supported: 'Supported',
    reason: 'Reason',
    yes: 'Yes',
    no: 'No',
    testCount_one: '{{count}} test',
    testCount_other: '{{count}} tests',
    noneNotApplicable: 'Every test case in this suite applies.',
    resultsAsOf: 'Results as of {{date}}.',
    status: {
      passed: 'Passed',
      failed: 'Failed',
      skipped: 'Skipped',
      error: 'Error',
      notApplicable: 'Not applicable',
      pending: 'Pending',
    },
  },
  data: {
    pics: { 'ocpp1.6': [], 'ocpp2.1': [] },
    suites: [
      {
        sut: 'csms',
        version: 'ocpp2.1',
        runDate: '2026-10-05',
        modules: [
          {
            id: 'A',
            label: 'A - Security',
            tests: [
              { id: 'TC_A_01_CSMS', name: 'Basic auth', status: 'passed' },
              { id: 'TC_A_02_CSMS', name: 'TLS', status: 'notApplicable', notApplicable: { item: 'X', reason: 'No TLS' } },
            ],
          },
        ],
      },
      { sut: 'cs', version: 'ocpp1.6', runDate: null, modules: [] },
    ],
  },
};

test('converts every component the website uses', () => {
  const source = fs.readFileSync(path.join(fixtures, 'components.mdx'), 'utf8');
  const expected = fs.readFileSync(path.join(fixtures, 'components.expected.md'), 'utf8');
  const actual = renderPage('csms/sample', source, { octt });
  assert.equal(actual, expected);
});

test('fails on an unknown component', () => {
  assert.throws(() => convertMdx('<Accordion>\ntext\n</Accordion>\n', { page: 'x/y' }), /unknown component <Accordion>/);
  assert.throws(() => convertMdx('<Widget foo="1" />\n', { page: 'x/y' }), /unknown component <Widget>/);
});

test('renders a decision flow as a numbered list with its notes', () => {
  const md = convertMdx(
    [
      '<DecisionFlow title="Which Tariff Wins" start="Check the tariffs" end="Default tariff applies" endBadge="Priority 0" yesLabel="Yes" noLabel="No">',
      '  <FlowCheck badge="Priority 50" question="Energy threshold reached?" note="Split billing only" result="Threshold tariff applies" />',
      '  <FlowCheck badge="Priority 40" question="Today is a holiday?" result="Holiday tariff applies" />',
      '  <FlowNote>The highest priority that matches wins.</FlowNote>',
      '</DecisionFlow>',
      '',
    ].join('\n'),
    { page: 'csms/pricing' },
  );
  assert.equal(
    md,
    [
      '**Which Tariff Wins**',
      '',
      '1. Check the tariffs.',
      '2. Priority 50: Energy threshold reached? Yes: Threshold tariff applies (Split billing only).',
      '3. Priority 40: Today is a holiday? Yes: Holiday tariff applies.',
      '4. Otherwise: Default tariff applies (Priority 0).',
      '',
      '- The highest priority that matches wins.',
      '',
    ].join('\n'),
  );
  assert.throws(() => convertMdx('<FlowCheck question="x" />\n', { page: 'x/y' }), /outside <DecisionFlow>/);
  assert.throws(() => convertMdx('<DecisionFlow>\n</DecisionFlow>\n', { page: 'x/y' }), /without a <FlowCheck>/);
});

test('fails on unbalanced blocks and fences', () => {
  assert.throws(() => convertMdx('<Callout>\ntext\n', { page: 'x/y' }), /not closed/);
  assert.throws(() => convertMdx('</Callout>\n', { page: 'x/y' }), /without a matching/);
  assert.throws(() => convertMdx('```bash\necho\n', { page: 'x/y' }), /unterminated code fence/);
  assert.throws(() => convertMdx('<Step>\nx\n</Step>\n', { page: 'x/y' }), /outside <Steps>/);
});

test('OCTT components need the results data', () => {
  assert.throws(() => convertMdx('<OcttSummary />\n', { page: 'x/y' }), /needs the OCTT results data/);
});

test('renders the certification profile summary of an OCPP 2.0.1 suite', () => {
  const labels = {
    ...octt.labels,
    profile: 'Certification profile',
    requirement: 'Requirement',
    mandatory: 'Mandatory',
    conditional: 'Conditional',
    informative: 'Informative (no profile)',
    profiles: { Core: 'Core', AdvancedSecurity: 'Advanced Security' },
  };
  const data = {
    pics: {},
    suites: [
      {
        sut: 'csms',
        version: 'ocpp2.0.1',
        runDate: '2026-10-20',
        modules: [],
        profileSummary: [
          { profile: 'Core', requirement: 'mandatory', total: 3, counts: { passed: 2, failed: 1 } },
          { profile: 'AdvancedSecurity', requirement: 'conditional', total: 1, counts: { passed: 1 } },
          { profile: null, requirement: null, total: 2, counts: { passed: 2 } },
        ],
      },
    ],
  };
  const out = renderOctt('OcttProfileSummary', { version: 'ocpp2.0.1', sut: 'csms' }, { data, labels });
  assert.deepEqual(out, [
    '',
    '| Certification profile | Requirement | Total | Passed | Failed |',
    '|---|---|---|---|---|',
    '| Core | Mandatory | 3 | 2 | 1 |',
    '| Advanced Security | Conditional | 1 | 1 | 0 |',
    '| Informative (no profile) | - | 2 | 2 | 0 |',
    '',
  ]);
  const summary = renderOctt('OcttSummary', {}, { data, labels });
  assert.match(summary.join('\n'), /\| OCPP 2\.0\.1 \|/);
  assert.match(summary.join('\n'), /csms-ocpp201/);
});

test('helpers', () => {
  assert.deepEqual(parseAttrs(' type="warning" title=\'Hi\' n={"x"}'), { type: 'warning', title: 'Hi', n: 'x' });
  assert.equal(
    absolutizeLinks('[a](/docs/x) ![b](/images/y.png) [c](https://example.com/z)'),
    '[a](https://www.evtivity.com/docs/x) ![b](https://www.evtivity.com/images/y.png) [c](https://example.com/z)',
  );
  assert.equal(referenceName('csms/stations'), 'stations.md');
  assert.equal(referenceName('mobile-app/guide/payments'), 'guide-payments.md');
  assert.deepEqual(splitFrontmatter('---\ntitle: "T"\n---\nbody\n'), { meta: { title: 'T' }, body: 'body\n' });
});

test('converts imported content in place and renders the Local Controller conformance components', () => {
  const page =
    'import Cases from "~/content/lc-conformance/a.mdx";\nimport { LcRequirementMatrix } from "~/components/docs/lc-conformance";\n\n<Cases />\n\n<LcRequirementMatrix />\n\n<LcPartlyMet />\n\n<LcImplementationStatement />\n\n<LcConformanceResults mode="universal" />\n';
  const octtLabels = {
    testId: 'Test ID',
    name: 'Name',
    statusLabel: 'Status',
    status: {
      passed: 'Passed',
      failed: 'Failed',
      pending: 'Pending',
      partlyMet: 'Partly met',
      notApplicable: 'Not applicable',
    },
  };
  const labels = {
    noResults: 'No results yet.',
    resultsOf: 'Results of {{tag}}, run on {{date}}.',
    applies: 'Applies',
    noDuty: 'No duty',
    dependsOn: 'Depends on {{item}}',
    version16: 'OCPP 1.6 (beyond)',
    requirement: 'Requirement',
    reason: 'Reason',
    item: 'Item',
    modes: { evtivity: 'EVtivity mode', universal: 'Universal mode' },
  };
  const na = { universal: { item: 'IS-01', reason: 'No link.' } };
  const data = {
    modules: [
      {
        id: 'A',
        label: 'A - Own',
        tests: [
          { id: 'T1', name: 'One', notApplicable: na },
          { id: 'T2', name: 'Two', notApplicable: {} },
        ],
      },
    ],
    requirements: [
      { id: 'LC.010', where: '4.1', kind: 'SHALL', cases: 'A_01', applicability: { evtivity: 'applies', universal: 'IS-01' } },
      { id: 'LC.100', where: '4.2', kind: 'MAY', cases: 'E_02', applicability: { evtivity: 'per IS-09', universal: 'noDuty' } },
      {
        id: 'LC.200',
        where: '4.3',
        kind: 'SHALL',
        cases: 'F_01',
        applicability: { evtivity: 'applies', universal: 'applies' },
        partlyMet: ['evtivity'],
      },
    ],
    partlyMet: [{ requirements: ['LC.200'], reason: 'Sent on reconnect.' }],
    statement: [{ id: 'IS-01', item: 'Own link', evtivity: 'Supported.', universal: 'Not supported.' }],
    results: null,
  };
  const readContent = (file) => {
    assert.equal(file, 'lc-conformance/a.mdx');
    return '{/* generated */}\n\n## T1 One\n\nSends &#123;x&#125;.\n';
  };
  const convert = (d) =>
    convertMdx(page, { page: 'x/y', lc: { data: d, labels, octt: octtLabels }, readContent });
  const none = convert(data);
  assert.match(none, /## T1 One\n\nSends \{x\}\./);
  assert.match(none, /\| LC\.010 \| 4\.1 \| SHALL \| A_01 \| Applies \| Not applicable \(IS-01\) \|/);
  assert.match(none, /\| LC\.100 .* \| Depends on IS-09 \| No duty \|/);
  assert.match(none, /\| LC\.200 .* \| Partly met \| Applies \|/);
  assert.match(none, /\| LC\.200 \| Sent on reconnect\. \|/);
  assert.match(none, /\| IS-01 \| Own link \| Supported\. \| Not supported\. \|/);
  assert.match(none, /No results yet\./);
  assert.match(none, /\| T2 \| Two \| Applies \|/);
  assert.doesNotMatch(none, /Passed/);

  const mode = {
    runDate: '2026-12-30',
    tests: { T1: { status: 'notApplicable', versions: {} }, T2: { status: 'failed', versions: { 2.1: 'failed' } } },
    requirements: { 'LC.010': 'passed', 'LC.100': 'pending' },
  };
  const withResults = convert({ ...data, results: { tag: 'v1.2.3', modes: { evtivity: mode, universal: mode } } });
  assert.match(withResults, /Results of v1\.2\.3, run on 2026-12-30\./);
  assert.match(withResults, /\| T2 \| Two \| Failed \| - \| - \|/);
  assert.match(withResults, /\| LC\.100 .* \| Pending \(Depends on IS-09\) \| No duty \|/);
  assert.throws(() => convertMdx('<LcConformanceSummary />\n', { page: 'x/y' }), /needs the Local Controller conformance data/);
});

test('converts a diagram to its boxes and connections', () => {
  const diagram = [
    '<Diagram',
    '  title="How It Connects"',
    '  nodes={[',
    '    { id: "api", at: [0, 0], span: 2, title: "REST API", note: "Fastify", tone: "primary" },',
    '    { id: "db", at: [0, 1], title: "Database" },',
    '  ]}',
    '  edges={[',
    '    { from: "api", to: "db", both: true, label: "SQL" },',
    '    { from: "db", to: "api" },',
    '  ]}',
    '/>',
  ];
  const md = convertMdx(['Before.', '', ...diagram, '', 'After.'].join('\n'), { page: 'x/y' });
  assert.equal(
    md,
    'Before.\n\n**How It Connects**\n\n- REST API: Fastify\n- Database\n\nConnections:\n\n- REST API <-> Database (SQL)\n- Database -> REST API\n\nAfter.\n',
  );
  assert.throws(() => convertMdx(diagram.slice(0, -1).join('\n'), { page: 'x/y' }), /not closed/);
  assert.throws(() => convertMdx(diagram.join('\n').replace('to: "db"', 'to: "x"'), { page: 'x/y' }), /no box/);
});

test('writes one index line per page in menu order', () => {
  const menu = menuOrder(
    [
      '{ titleKey: "a", href: "/docs/csms/stations", children: [',
      '  { titleKey: "b", href: "/docs/csms/station-status" },',
      '] },',
      '{ titleKey: "c", href: "/docs/mobile-app/guide/payments" },',
      '{ titleKey: "d", href: "https://example.com/docs/x" },',
    ].join('\n'),
  );
  assert.deepEqual(menu, ['csms/stations', 'csms/station-status', 'mobile-app/guide/payments']);
  const page = (pageId, title, description) => ({
    pageId,
    source: `---\ntitle: "${title}"\n${description ? `description: "${description}"\n` : ''}---\nbody\n`,
  });
  const index = renderIndex(
    [
      page('mobile-app/guide/payments', 'Payments', 'Your site&#39;s cards.'),
      page('csms/zones', 'Zones'),
      page('csms/areas', 'Areas'),
      page('csms/station-status', 'Station Status', 'What each status means.'),
      page('csms/stations', 'Stations', 'Manage stations.'),
    ],
    menu,
  );
  assert.match(index, /^Generated from .*https:\/\/www\.evtivity\.com\/docs\. Do not edit\.\n/);
  assert.deepEqual(
    index.split('\n').filter((l) => l.startsWith('- ')),
    [
      '- `stations.md`: Stations. Manage stations.',
      '- `station-status.md`: Station Status. What each status means.',
      '- `guide-payments.md`: Payments. Your site\'s cards.',
      '- `areas.md`: Areas',
      '- `zones.md`: Zones',
    ],
  );
  assert.throws(() => renderIndex([{ pageId: 'x/y', source: 'body\n' }], menu), /x\/y: no title/);
});

test('assigns a page to the skill of its pattern, else of its section', () => {
  const sections = { csms: 'evtivity-csms' };
  const pages = ['csms/sites', 'csms/load-management', 'csms/load-management-setup'];
  const assigned = assignPages(pages, { sections, pages: { 'evtivity-energy': ['csms/load-management*'] } });
  assert.deepEqual(assigned, [
    ['csms/sites', 'evtivity-csms'],
    ['csms/load-management', 'evtivity-energy'],
    ['csms/load-management-setup', 'evtivity-energy'],
  ]);
  assert.throws(() => assignPages(pages, { sections, pages: { a: ['csms/gone'] } }), /no page matches csms\/gone/);
  assert.throws(
    () => assignPages(pages, { sections, pages: { a: ['csms/sites'], b: ['csms/s*'] } }),
    /csms\/sites belongs to a and b/,
  );
});
