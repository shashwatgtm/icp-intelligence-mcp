import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, fact, day } from './r10-fixtures.mjs';
test('R10 fix 10: the same dated AI partnership reaches triggers, HEART and scoring', async () => {
  const evidence = fact('partnership', `"Velvet Orbit launched an AI deployment service with Copper Halo" (published ${day})`, { source: 'Company feed' });
  const c = co({ news: [evidence] });
  assert.equal(T.triggersOf(c)[0].kind, 'product launch'); assert.equal(T.triggersOf(c)[0].points,5);
  assert.match(T.heartRead(c, 'data software'), /AI deployment/);
  const cell = T.scoreCriterion(c, { criterion: 'AI investment', values: ['AI investment'] });
  assert.equal(cell.points, 15); assert.equal(cell.fact.url, evidence.url);
  const lookup = L.companyLookup; L.companyLookup = async () => c;
  try { const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['velvet-orbit.test'], scoring_criteria: [{ criterion: 'AI investment', values: ['yes'] }] }); assert.doesNotMatch(answer.text, /MISSING:/); } finally { L.companyLookup = lookup; }
});
test('R10 fix 10: dated hiring facts score even without a board model; old event dates do not', () => {
  const c = co({ news: [fact('hiring', `12 engineering roles opened in a hiring burst (published ${day})`, {source:'Lever job board'})] });
  assert.equal(T.scoreCriterion(c, { criterion: 'Hiring burst', values: ['10+ roles'] }).points, 15);
  c.news[0].event_date = '2021-01-01';
  assert.equal(T.scoreCriterion(c, { criterion: 'Hiring burst', values: ['yes'] }).points, 0);
  const ai = co({ news: [fact('partnership', `AI partnership launched in 2021 (published ${day})`)] });
  assert.equal(T.scoreCriterion(ai, { criterion: 'AI investment', values: ['yes'] }).points, 0);
});
