import test from 'node:test';
import assert from 'node:assert/strict';
import { T, L, require, co, page } from './r10-fixtures.mjs';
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
    assert.match(T.scoreCriterion(co(), { criterion: condition, values: ['yes'] }).missing, /no explicit/);
  }
  const lookup = L.companyLookup; L.companyLookup = async () => co({ pages: [page('home', 'Velvet Orbit', 'Our operations team needs CRM.')] });
  try { const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['velvet-orbit.test'], scoring_criteria: [{ criterion: 'Needs CRM', values: ['yes'] }] }); assert.match(answer.text, /Needs CRM[^\n]+Rule: seller-listed matches score full weight/); } finally { L.companyLookup = lookup; }
});
