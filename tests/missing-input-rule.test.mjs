import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { after, before, mock, test } from 'node:test';
import handle from '../netlify/functions/mcp.mjs';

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
test('only the market-sizing descriptions differ from the live definitions', async () => {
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
