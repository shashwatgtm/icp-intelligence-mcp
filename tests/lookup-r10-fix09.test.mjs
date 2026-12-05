import test from 'node:test';
import assert from 'node:assert/strict';
import { T, L, require, co, page, fact } from './r10-fixtures.mjs';
const { pointsFor } = require('../dist/rw-icp.js');
test('R10 fix 09: absence, need and competing products are not implicit exclusions', () => {
  for (const value of ['no CRM', 'without CRM', 'not yet using CRM', 'needs CRM', 'competing product', 'own platform']) assert.equal(pointsFor('Desired condition', [value], 25, true).points[0], 25);
  assert.deepEqual(pointsFor('Desired condition', ['exclude banks', 'not a fit: insurers', 'software'], 25, true).points, [0, 0, 25]);
});
test('R10 fix 09: matching explicit absence or need scores full; missing technology is not absence', async () => {
  for (const condition of ['No CRM', 'Without CRM', 'Not yet using CRM', 'Needs CRM']) {
    const c = co({ pages: [page('home', 'Velvet Orbit', `Our operations team ${condition.toLowerCase()}.`)] });
    const cell = T.scoreCriterion(c, { criterion: condition, importance: 'critical', values: ['yes'] });
    assert.equal(cell.points, 25); assert.match(cell.rule, /stated absence or need/);
    assert.match(T.scoreCriterion(co(), { criterion: condition, values: ['yes'] }).missing, /missing observed technology or explicit condition/);
  }
  const lookup = L.companyLookup; L.companyLookup = async () => co({ pages: [page('home', 'Velvet Orbit', 'Our operations team needs CRM.')] });
  try { const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['velvet-orbit.test'], scoring_criteria: [{ criterion: 'Needs CRM', values: ['yes'] }] }); assert.match(answer.text, /Needs CRM[^\n]+seller-listed matches score full weight/); } finally { L.companyLookup = lookup; }
});

test('R10 fix 09: observed technology cannot prove its stated absence', () => {
  const c = co({ tech: [fact('technology seen on homepage', 'HubSpot')] });
  assert.equal(T.scoreCriterion(c, { criterion: 'CRM', values: ['No HubSpot'] }).points, 0);
});

test('R10 fix 09: seller absence options survive the complete input guard in any position', async () => {
  const { default: handler } = await import('../netlify/functions/mcp.mjs');
  const response = await handler(new Request('https://local.invalid/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'icp_scoring_model', arguments: { scoring_criteria: [{ criterion: 'CRM state', values: ['None', 'No CRM', 'Needs CRM'], importance: 'important' }] } } }) }));
  const data = await response.json(); const text = data.result.content.map(c => c.text || '').join('\n');
  assert.doesNotMatch(text, /Missing input:/); assert.match(text, /None \(15 pts\)/); assert.match(text, /No CRM \(15 pts\)/);
});
