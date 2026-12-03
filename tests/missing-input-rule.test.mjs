import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { after, before, mock, test } from 'node:test';
import handle from '../netlify/functions/mcp.mjs';
import { parseHTML } from 'linkedom';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const cases = read('./fixtures/missing-input-cases.json');
const live = read('../docs/live-tools-list-20261201.json');
const now = Date.UTC(2026, 10, 16, 12);
let requestId = 0;

async function rpc(method, params = {}) {
  const id = ++requestId;
  const response = await handle(new Request('https://offline.invalid/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  }));
  assert.equal(response.status, 200);
  const message = await response.json();
  assert.equal(message.id, id);
  assert.equal(message.error, undefined);
  return message.result;
}

const call = (name, args) => rpc('tools/call', { name, arguments: args });
const answer = result => result.content.filter(part => part.type === 'text').map(part => part.text).join('\n');
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const definitions = tools => tools.map(({ name, description, inputSchema, outputSchema }) => ({ name, description, inputSchema, outputSchema }));

before(() => mock.timers.enable({ apis: ['Date'], now }));
after(() => mock.timers.reset());

const baseline = read('./fixtures/missing-input-baseline.json');
test('only the market sizing and scoring descriptions differ from the live definitions', async () => {
  const { tools } = await rpc('tools/list');
  const expected = live.result.tools.map(tool => tool.name).sort();
  assert.deepEqual(tools.map(tool => tool.name).sort(), expected);
  assert.deepEqual(cases.map(testCase => testCase.tool).sort(), expected);
  const market = tools.find(tool => tool.name === 'tam_sam_som_calculator');
  const liveMarket = live.result.tools.find(tool => tool.name === market.name);
  assert.match(market.description, /asks for each missing rate/);
  market.description = liveMarket.description;
  for (const [field, expected] of [
    ['icp_percentage', /withholds SAM and SOM/],
    ['year1_market_share_target', /withholds SOM/],
  ]) {
    const property = market.inputSchema.properties[field];
    assert.match(property.description, expected);
    property.description = liveMarket.inputSchema.properties[field].description;
  }
  const scoring = tools.find(tool => tool.name === 'icp_scoring_model');
  assert.match(scoring.description, /asks for them before building a scoring model/);
  assert.match(scoring.description, /criterion, its importance or its scoring values are missing/);
  assert.doesNotMatch(scoring.description, /returns a labelled example model/);
  scoring.description = live.result.tools.find(tool => tool.name === scoring.name).description;
  assert.equal(digest(definitions(tools)), baseline.definitions);
  const initialize = await rpc('initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'regression', version: '1' } });
  assert.deepEqual(initialize.serverInfo, baseline.serverInfo);
});

for (const { tool, args, field, label, blank } of cases) {
  test(tool + ' preserves the bytes of a complete call', async () => {
    const result = await call(tool, args);
    assert.equal(result.isError, undefined, answer(result));
    assert.equal(digest(result), baseline.answers[tool], answer(result));
  });

  test(tool + ' names missing ' + field, async () => {
    const incomplete = structuredClone(args);
    const path = field.split('.');
    const holder = path.slice(0, -1).reduce((value, key) => value[key], incomplete);
    if (blank) holder[path.at(-1)] = '';
    else delete holder[path.at(-1)];
    const result = await call(tool, incomplete);
    if (tool === 'account_prioritization') {
      assert.equal(result.isError, undefined);
      assert.deepEqual(result.structuredContent.result.accounts, []);
    } else {
      assert.equal(result.isError, true, answer(result));
      assert.equal(result.structuredContent, undefined);
    }
    const lines = answer(result).split('\n');
    const marker = lines.indexOf('MISSING: ' + label);
    assert.ok(marker !== -1, answer(result));
    assert.match(lines[marker + 1], /^Supply \S.*\.$/);
    assert.doesNotMatch(answer(result), /[\u2013\u2014]/u);
  });
}

test('market sizing stops at the last supported calculation', async () => {
  const original = cases.find(entry => entry.tool === 'tam_sam_som_calculator').args;
  const { icp_percentage, ...noFit } = original;
  const text = answer(await call('tam_sam_som_calculator', noFit));
  assert.match(text, /^MISSING: icp percentage$/m);
  assert.match(text, /TAM = \$50\.4M/);
  assert.match(text, /annual contract value/i);
  assert.doesNotMatch(text, /(?:SAM|SOM) = \$|\b30%\b|\bDeals needed\b/i);
  const { year1_market_share_target, ...noShare } = original;
  const partial = answer(await call('tam_sam_som_calculator', noShare));
  assert.match(partial, /^MISSING: year1 market share target$/m);
  assert.match(partial, /SAM = \$20\.2M/);
  assert.doesNotMatch(partial, /SOM = \$|\bDeals needed\b/i);
});

test('a custom weighting rule cannot borrow an omitted percentage', async () => {
  const args = structuredClone(cases.find(entry => entry.tool === 'account_prioritization').args);
  delete args.prioritization_weights.intent;
  const result = await call('account_prioritization', args);
  assert.equal(result.isError, true);
  assert.match(answer(result), /^MISSING: prioritization weights intent$/m);
  assert.equal(result.structuredContent, undefined);
});

const marketRateCases = [
  {
    // 1,400 × $36,000 = $50,400,000. Neither downstream figure is supported without the two rates.
    name: 'both rates omitted',
    args: { total_potential_companies: 1400, average_contract_value: 36000 },
    tam: '$50.4M',
    missing: ['icp percentage', 'year1 market share target'],
  },
  {
    // 80 × $12,000 = $960,000. A 4% share of an unknown SAM cannot produce either downstream figure.
    name: 'only the Year 1 share supplied',
    args: { total_potential_companies: 80, average_contract_value: 12000, year1_market_share_target: 4 },
    tam: '$960K',
    missing: ['icp percentage'],
  },
  {
    // 20 × $5,000 = $100,000. 0% × $100,000 = $0 SAM. The seller still has to supply a share.
    name: 'zero match rate and omitted share',
    args: { total_potential_companies: 20, average_contract_value: 5000, icp_percentage: 0 },
    tam: '$100K',
    sam: '$0',
    missing: ['year1 market share target'],
  },
];

for (const { name, args, tam, sam, missing } of marketRateCases) {
  test('published market sizing contract handles ' + name, async () => {
    const result = await call('tam_sam_som_calculator', args);
    const text = answer(result);
    assert.equal(result.isError, undefined);
    assert.ok(text.includes('TAM = ' + tam));
    if (sam === undefined) assert.doesNotMatch(text, /SAM = \$/);
    else assert.ok(text.includes('SAM = ' + sam + '**'));
    assert.deepEqual(Array.from(text.matchAll(/^MISSING: (.*)$/gm), match => match[1]), missing);
    assert.doesNotMatch(text, /SOM = \$|\bDeals needed\b|\bExample figure\b/i);
  });
}

const scoringCriteriaCases = [
  {
    // There are no named criteria in an omitted field, so there is nothing to weigh or score.
    name: 'omitted criteria',
    args: {},
    missing: ['scoring criteria'],
  },
  {
    // An empty list contains zero criteria and calls for the same input as an omitted list.
    name: 'empty criteria list',
    args: { scoring_criteria: [] },
    missing: ['scoring criteria'],
  },
  {
    // The first criterion is usable. The second supplies a level but leaves its name blank.
    name: 'partially named criteria',
    args: { scoring_criteria: [
      { criterion: 'Approval ownership', importance: 'critical', values: ['Named owner'] },
      { criterion: ' ', importance: 'important', values: ['Named sponsor'] },
    ] },
    missing: ['scoring criteria entry 2 criterion'],
  },
  {
    // The name and importance are usable. They do not specify which integration states to score.
    name: 'an important criterion without values',
    args: { scoring_criteria: [{ criterion: 'Core system integration', importance: 'important' }] },
    missing: ['scoring criteria entry 1 values'],
  },
  {
    // A value and a criterion name do not give a weight when the importance field contains only spaces.
    name: 'a blank importance with a supplied value',
    args: { scoring_criteria: [{ criterion: 'Review status', importance: ' ', values: ['Review started'] }] },
    missing: ['scoring criteria entry 1 importance'],
  },
  {
    // An empty list supplies zero security ownership states. Critical importance cannot fill that gap.
    name: 'a critical criterion with an empty values list',
    args: { scoring_criteria: [{ criterion: 'Security review ownership', importance: 'critical', values: [] }] },
    missing: ['scoring criteria entry 1 values'],
  },
  {
    // The first criterion has one usable value. The two placeholders for the second leave it with none.
    // A maximum or tier based on the first alone would silently drop the second criterion.
    name: 'a second criterion with placeholders only',
    args: { scoring_criteria: [
      { criterion: 'Internal sponsorship', importance: 'critical', values: ['Sponsor identified'] },
      { criterion: 'Training capacity', importance: 'nice_to_have', values: ['  ', 'TBD'] },
    ] },
    missing: ['scoring criteria entry 2 values'],
  },
];

for (const { name, args, missing } of scoringCriteriaCases) {
  test('published scoring contract handles ' + name, async () => {
    const result = await call('icp_scoring_model', args);
    const text = answer(result);
    assert.equal(result.isError, true);
    assert.deepEqual(Array.from(text.matchAll(/^MISSING: (.*)$/gm), match => match[1]), missing);
    assert.doesNotMatch(text, /\bexample model\b|\bScorecard\b|\bMaximum Score\b|\bQualification Tiers\b|\bfirst value you listed\b|\b\d+ (?:points|pts)\b/i);
  });
}

test('the scoring form and HowTo both request criteria, importance and values', () => {
  const page = readFileSync(new URL('../public/tools/icp-scoring-model/index.html', import.meta.url), 'utf8');
  const { document } = parseHTML(page);
  const form = document.querySelector('form[data-tool="icp_scoring_model"]');
  const howTo = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .flatMap(script => JSON.parse(script.textContent)['@graph'] ?? [])
    .find(node => node['@type'] === 'HowTo');
  assert.match(form.querySelector('.hx-help').textContent, /criterion, its importance and at least one value it scores/);
  assert.match(howTo.step[0].text, /criterion, its importance and at least one value it scores/);
  assert.equal(form.querySelector('label[for="f-scoring_criteria"] .hx-opt'), null);
});
