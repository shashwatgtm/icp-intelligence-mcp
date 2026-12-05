import test from 'node:test';
import assert from 'node:assert/strict';
import { T, require, co, fact, at, day } from './r10-fixtures.mjs';
const { pointsFor } = require('../dist/rw-icp.js');
test('R10 fix 08: all stated stages and numeric ranges score the full weight in any order', () => {
  for (const values of [['Series A', 'Series B', 'Series C', 'Series D'], ['Series D', 'Series C', 'Series B', 'Series A'], ['10-50', '51-100', '101-500']]) assert.deepEqual(pointsFor('Stage or size', values, 25, true).points, values.map(() => 25));
  for (const stage of ['Series A', 'Series B', 'Series C', 'Series D']) {
    const c = co({ funding: { stage, text: `Raised ${stage}`, date: day, url: 'https://velvet-orbit.test/round', source: 'Company feed', at } });
    for (const values of [['Series A', 'Series B', 'Series C', 'Series D'], ['Series A to D']]) assert.equal(T.scoreCriterion(c, { criterion: 'Funding stage', importance: 'critical', values }).points, 25);
  }
  assert.equal(T.scoreCriterion(co({ facts: [fact('employees', '90')] }), { criterion: 'Employee count', values: ['10-50', '51-100'] }).points, 15);
  assert.equal(T.scoreCriterion(co({ facts: [fact('employees', '900')] }), { criterion: 'Employee count', values: ['10-50', '51-100'] }).points, 0);
});
