import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, S, co, at, day, network } from './r10-fixtures.mjs';
const record = (c, text) => S.observeFunding(c, text, 'https://velvet-orbit.test/round', 'Company page', at);
test('R10 fix 13: a stage without the round date cannot borrow a page publication date', () => {
  const c = co(); record(c, `Velvet Orbit raised Series B. Page published ${day}.`);
  assert.equal(c.funding, undefined);
  assert.match(T.scoreCriterion(c, { criterion: 'Funding stage', values: ['Series B'] }).missing, /own date/);
});
test('R10 fix 13: old round is dated and labelled, and a later round wins regardless of read order', () => {
  const c = co(); record(c, 'Velvet Orbit raised Series B on May 12, 2022.');
  let cell = T.scoreCriterion(c, { criterion: 'Funding stage', values: ['Series B'] });
  assert.equal(cell.points, 15); assert.match(cell.shown, /2022-05-12.*may be out of date/);
  record(c, `Velvet Orbit raised Series C on ${day}.`);
  record(c, 'Velvet Orbit raised Series A on May 12, 2020.');
  assert.equal(c.funding.stage, 'Series C');
  cell = T.scoreCriterion(c, { criterion: 'Funding stage', values: ['Series B'] }); assert.equal(cell.points, 0);
  assert.equal(T.scoreCriterion(c, { criterion: 'Funding stage', values: ['Series C'] }).points, 15);
});
test('R10 fix 13: an undated later stage prevents scoring an older stage as current', () => {
  const c = co(); record(c, 'Velvet Orbit raised Series B on May 12, 2022.'); record(c, 'Velvet Orbit raised Series D.');
  assert.equal(T.scoreCriterion(c, { criterion: 'Funding stage', values: ['Series B'] }).points, undefined);
});
test('R10 fix 13: homepage round text is read with its own event date', async () => {
  await network(async url => new Response(url.endsWith('/robots.txt') ? '' : '<title>Velvet Orbit</title><p>Velvet Orbit raised Series B on May 12, 2022 to develop workflow software.</p>'), async () => {
    const c = co({ domain: 'round-fixture.com' }); await L.website(c.domain, [], c);
    assert.equal(c.funding.date, '2022-05-12'); assert.equal(c.funding.stage, 'Series B');
  });
});

test('R10 fix 13: a round date in the announcement summary belongs to its single named stage', () => {
  const c = co(); record(c, 'Velvet Orbit raised Series B. The round closed on May 12, 2022.');
  assert.equal(c.funding?.date, '2022-05-12');
});

test('R10 fix 13: two rounds in one sentence keep their separate event dates', () => {
  const c = co(); record(c, `Velvet Orbit raised Series B on May 12, 2022 and Series C on ${day}.`);
  assert.equal(c.fundingRounds.length, 2); assert.equal(c.funding.stage, 'Series C'); assert.equal(c.funding.date, day);
});
