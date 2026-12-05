import test from 'node:test';
import assert from 'node:assert/strict';
import { T, co, fact, page } from './r10-fixtures.mjs';
test('R10 fix 06: homepage evidence survives a generic registry industry', () => {
  const c = co({ facts: [fact('industry', 'software')], pages: [page('home', 'Velvet Orbit | Railway inspection software', 'Developer tools for railway inspection')] });
  for (const value of ['railway inspection', 'developer tools']) {
    const cell = T.scoreCriterion(c, { criterion: 'Industry', values: [value] });
    assert.equal(cell.points, 15); assert.equal(cell.fact.url, 'https://velvet-orbit.test/home');
  }
});
test('R10 fix 06: pricing page product type and homepage pricing both count', () => {
  const c = co({ pages: [page('home', 'Velvet Orbit', 'Usage-based pricing for workflow teams.'), page('pricing', 'Hosted automation', 'Our developer tools include automated workflow testing.')] });
  assert.equal(T.scoreCriterion(c, { criterion: 'Pricing', values: ['usage based'] }).points, 15);
  const product = T.scoreCriterion(c, { criterion: 'Product type', values: ['developer tools'] });
  assert.equal(product.points, 15); assert.equal(product.fact.url, 'https://velvet-orbit.test/pricing');
  assert.match(T.scoreCriterion(c, { criterion: 'Product type', values: ['banking'] }).missing, /no evidence/);
});
