// Helix results view: additive metadata only. The tool contract and the answer text stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { parseHTML } from 'linkedom';
import { BUILD_PROFILE } from '../dist/build-profile.js';
import { WIDGET_ORIGIN } from '../dist/widget-origin.js';
import { withInputDescriptions } from './fixtures/expected-tool-inventory.mjs';

const TOOL = 'account_prioritization';
const URI = 'ui://helix/results/v1.html';
const sharedTools = new Set([TOOL]);
if (BUILD_PROFILE.profile === 'current') sharedTools.add('tam_sam_som_calculator');
if (BUILD_PROFILE.profile !== 'wave') sharedTools.add('icp_scoring_model');
const ARGS = {"product_category":"a spend management platform for mid market finance teams","company":"Sample seller 2","accounts":[{"name":"Account Alpha","fit_score":84,"intent_signals":71,"relationship":60,"timing":"now"},{"name":"Account Beta","fit_score":56,"intent_signals":40,"relationship":75,"timing":"soon"},{"name":"Account Gamma","fit_score":32,"intent_signals":25,"relationship":20,"timing":"later"}],"prioritization_weights":{"fit":35,"intent":35,"relationship":15,"timing":15}};
const BAD = {"accounts":[{"name":"Account Alpha","fit_score":150}]};
const liveInventory = JSON.parse(readFileSync(new URL('../docs/live-tools-list-20261201.json', import.meta.url), 'utf8')).result;
const expectedTools = withInputDescriptions(liveInventory).tools;
const { default: handler } = await import(new URL('../netlify/functions/mcp.mjs', import.meta.url));
let id = 0;
async function rpc(method, params = {}) {
  const response = await handler(new Request('https://local.invalid/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }) }));
  const message = await response.json();
  assert.ok(!message.error, JSON.stringify(message.error));
  return message.result;
}
const text = (result) => result.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n');

test('only selected tools link to the shared widget and the current tool contract has the corrected input descriptions', async () => {
  const { tools } = await rpc('tools/list');
  if (BUILD_PROFILE.profile === 'current') {
    assert.deepEqual(tools.map((t) => [t.name, t.description, t.inputSchema]), expectedTools.map((t) => [t.name, t.description, t.inputSchema]));
  }
  for (const tool of tools) {
    if (sharedTools.has(tool.name)) assert.deepEqual(tool._meta, { ...(expectedTools.find((t) => t.name === tool.name)?._meta ?? {}), ui: { resourceUri: URI }, 'openai/outputTemplate': URI });
    else assert.notEqual(tool._meta?.ui?.resourceUri, URI);
  }
});

test('the view resource is listed once with Helix host metadata and a strict CSP whose hashes match the inline code', async () => {
  const { resources } = await rpc('resources/list');
  const listed = resources.filter((r) => r.uri === URI);
  assert.equal(listed.length, 1);
  assert.equal(listed[0].name, 'helix-results');
  const domain = BUILD_PROFILE.domainEnabled && WIDGET_ORIGIN ? WIDGET_ORIGIN : undefined;
  const meta = {
    ui: { prefersBorder: true, ...(domain ? { domain } : {}), csp: { connectDomains: [], resourceDomains: [], frameDomains: [] } },
    'openai/widgetDescription': 'Helix results view: the complete server answer in sections, with a copy control. It calculates nothing.',
    'openai/widgetPrefersBorder': true,
    ...(domain ? { 'openai/widgetDomain': domain } : {}),
    'openai/widgetCSP': { connect_domains: [], resource_domains: [], frame_domains: [] },
    'openai/ui': { availableDisplayModes: ['inline', 'fullscreen'] },
  };
  assert.deepEqual(listed[0]._meta, meta);
  const { contents } = await rpc('resources/read', { uri: URI });
  assert.equal(contents.length, 1);
  assert.equal(contents[0].mimeType, 'text/html;profile=mcp-app');
  assert.deepEqual(contents[0]._meta, meta);
  const html = contents[0].text;
  assert.doesNotMatch(html, /<(?:form|input|textarea)\b/i);
  assert.doesNotMatch(html, /lane.?f|draft/i);
  const hash = (s) => createHash('sha256').update(s, 'utf8').digest('base64');
  const script = /<script>([\s\S]*)<\/script>/.exec(html)[1], style = /<style>([\s\S]*?)<\/style>/.exec(html)[1];
  assert.match(html, new RegExp(`default-src 'none'; script-src 'sha256-${hash(script).replace(/[+/]/g, '\\$&')}'; style-src 'sha256-${hash(style).replace(/[+/]/g, '\\$&')}'`));
});

test('a successful answer keeps its text and gains a deterministic view that carries the text once', async () => {
  const first = await rpc('tools/call', { name: TOOL, arguments: ARGS });
  const second = await rpc('tools/call', { name: TOOL, arguments: ARGS });
  assert.ok(!first.isError);
  assert.deepEqual(Object.keys(first._meta), ['helixResults']);
  assert.equal(first._meta.helixResults.text, text(first));
  assert.equal(first._meta.helixResults.tool, TOOL);
  assert.equal(first._meta.helixResults.sections, undefined);
  assert.equal(JSON.stringify(first), JSON.stringify(second));
});

test('an input error answer carries no view', async () => {
  const result = await rpc('tools/call', { name: TOOL, arguments: BAD });
  assert.equal(result.isError, true);
  assert.equal(result._meta?.helixResults, undefined);
});

async function renderSharedResult(result) {
  const { contents: [{ text: html }] } = await rpc('resources/read', { uri: URI });
  const { window, document } = parseHTML(html);
  window.parent = window;
  window.openai = { toolResponseMetadata: result._meta };
  runInNewContext(/<script>([\s\S]*?)<\/script>/.exec(html)[1], { window, document });
  return document;
}

test('static results are discoverable and the server has no resource templates', async () => {
  assert.deepEqual(await rpc('resources/templates/list'), { resourceTemplates: [] });
  const { resources } = await rpc('resources/list');
  assert.equal(resources.filter(resource => resource.uri === URI).length, 1);
});

const addedCases = {
  tam_sam_som_calculator: {
    arguments: { total_potential_companies: 80, average_contract_value: 12000, icp_percentage: 25, year1_market_share_target: 4 },
    invalid: { total_potential_companies: 80 },
    title: 'TAM SAM SOM Calculator',
  },
  icp_scoring_model: {
    arguments: { scoring_criteria: [{ criterion: 'Approval ownership', importance: 'critical', values: ['Named owner'] }] },
    invalid: { scoring_criteria: [{ criterion: 'Approval ownership', importance: 'invalid', values: ['Named owner'] }] },
    title: 'ICP Scoring Model',
  },
};

for (const [name, sample] of Object.entries(addedCases)) {
  test(`${name} uses the shared view only in profiles that have no dedicated view`, async () => {
    const { tools } = await rpc('tools/list');
    const tool = tools.find((definition) => definition.name === name);
    const result = await rpc('tools/call', { name, arguments: sample.arguments });
    assert.ok(!result.isError);
    if (sharedTools.has(name)) {
      assert.equal(tool._meta.ui.resourceUri, URI);
      assert.deepEqual(result._meta.helixResults, { version: 2, tool: name, title: sample.title, text: text(result) });
      const document = await renderSharedResult(result);
      assert.equal(document.getElementById('title').textContent, sample.title);
      assert.ok(document.querySelector('#result h2'));
      assert.equal(document.getElementById('full').textContent, text(result));
      assert.equal(document.querySelector('select').closest('[hidden]').id, 'role-controls');
      assert.equal(document.getElementById('copy').closest('[hidden]'), null);
    } else {
      assert.match(tool._meta.ui.resourceUri, /^ui:\/\/helix-wave3-/);
      assert.equal(result._meta?.helixResults, undefined);
    }
    const invalid = await rpc('tools/call', { name, arguments: sample.invalid });
    assert.equal(invalid.isError, true);
    assert.equal(invalid._meta?.helixResults, undefined);
  });
}

const partialMarketCases = [
  {
    // 1,400 × $36,000 = $50,400,000. Neither SAM nor SOM can be calculated without the rates.
    name: 'both rates omitted',
    args: { total_potential_companies: 1400, average_contract_value: 36000 },
    tam: '$50.4M',
    missing: ['icp percentage', 'year1 market share target'],
  },
  {
    // 90 × $10,000 = $900,000. 40% of that is $360,000 SAM. With no share there is no SOM.
    name: 'Year 1 share omitted',
    args: { total_potential_companies: 90, average_contract_value: 10000, icp_percentage: 40 },
    tam: '$900K',
    sam: '$360K',
    missing: ['year1 market share target'],
  },
  {
    // 75 × $20,000 = $1,500,000. 0% of an unknown SAM does not supply the missing ICP fit.
    name: 'match rate omitted and share explicitly zero',
    args: { total_potential_companies: 75, average_contract_value: 20000, year1_market_share_target: 0 },
    tam: '$1.5M',
    missing: ['icp percentage'],
  },
  {
    // 20 × $5,000 = $100,000. A zero match rate yields $0 SAM and a missing share yields no SOM.
    name: 'zero match rate and share omitted',
    args: { total_potential_companies: 20, average_contract_value: 5000, icp_percentage: 0 },
    tam: '$100K',
    sam: '$0',
    missing: ['year1 market share target'],
  },
];

for (const { name, args, tam, sam, missing } of partialMarketCases) {
  test('the rendered market widget handles ' + name, { skip: BUILD_PROFILE.profile !== 'current' }, async () => {
    const result = await rpc('tools/call', { name: 'tam_sam_som_calculator', arguments: args });
    assert.ok(!result.isError);
    const document = await renderSharedResult(result);
    const rendered = document.getElementById('result').textContent;
    const source = document.getElementById('full').textContent;
    assert.equal(source, text(result));
    assert.ok(rendered.includes('TAM = ' + tam));
    if (sam === undefined) assert.doesNotMatch(rendered, /SAM = \$/);
    else assert.ok(rendered.includes('SAM = ' + sam));
    assert.deepEqual(Array.from(source.matchAll(/^MISSING: (.*)$/gm), match => match[1]), missing);
    for (const field of missing) assert.ok(rendered.includes('MISSING: ' + field));
    assert.doesNotMatch(rendered, /SOM = \$|\bDeals needed\b|\bExample figure\b/i);
  });
}

const incompleteScoringCases = [
  {
    // A named criterion and one value establish what to look for. No importance means no weight.
    name: 'a criterion without its importance',
    args: { scoring_criteria: [{ criterion: 'Deployment maturity', values: ['Pilot approved'] }] },
    missing: ['scoring criteria entry 1 importance'],
  },
  {
    // Spaces contain no importance label. A named review state still cannot be assigned a weight.
    name: 'a blank importance',
    args: { scoring_criteria: [{ criterion: 'Review status', importance: '  ', values: ['Review started'] }] },
    missing: ['scoring criteria entry 1 importance'],
  },
  {
    // A sales cycle pattern provides neither a scoring criterion nor values and weights for a rubric.
    name: 'a sales cycle correlation only',
    args: { success_correlation: 'Deals with a documented pilot close sooner' },
    missing: ['scoring criteria'],
  },
  {
    // This complete second criterion cannot fill in the missing weight for the first or give a model total.
    name: 'a missing importance alongside a complete criterion',
    args: { scoring_criteria: [
      { criterion: 'Launch scope', values: ['Multi team rollout'] },
      { criterion: 'Approval owner', importance: 'critical', values: ['Named sponsor'] },
    ] },
    missing: ['scoring criteria entry 1 importance'],
  },
  {
    // An explicitly empty scoring list is still zero usable criteria, even with a seller category.
    name: 'an empty criterion list',
    args: { product_category: 'deployment software', scoring_criteria: [] },
    missing: ['scoring criteria'],
  },
  {
    // A critical weighting says how much the criterion matters. It does not supply a value to apply it to.
    name: 'an empty scoring values list',
    args: { scoring_criteria: [{ criterion: 'Review ownership', importance: 'critical', values: [] }] },
    missing: ['scoring criteria entry 1 values'],
  },
];

for (const { name, args, missing } of incompleteScoringCases) {
  test('the scoring tool supplies a MISSING prompt and no widget model for ' + name, async () => {
    const result = await rpc('tools/call', { name: 'icp_scoring_model', arguments: args });
    assert.equal(result.isError, true);
    assert.deepEqual([...text(result).matchAll(/^MISSING: (.*)$/gm)].map(match => match[1]), missing);
    assert.doesNotMatch(text(result), /\b(?:Maximum Score|Qualification Tiers|Scorecard)\b|\b\d+ (?:points|pts)\b/i);
    assert.equal(result._meta?.helixResults, undefined);
  });
}
