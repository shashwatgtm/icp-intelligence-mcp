import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, fact, json, network } from './r10-fixtures.mjs';
test('R10 fix 03: listed company values score from every supported exchange evidence field', () => {
  for (const [field, source] of [['listing (SEC EDGAR)', 'SEC EDGAR'], ['stock exchange (as listed on Wikidata)', 'Wikidata'], ['stock exchange (Wikipedia traded_as)', 'Wikipedia'], ['regulated market', 'GLEIF'], ['regulated market', 'FIRDS']]) {
    const c = co({ facts: [fact(field, 'Example regulated equity exchange', { source })] });
    const cell = T.scoreCriterion(c, { criterion: 'Company type', importance: 'critical', values: ['listed company'] });
    assert.equal(cell.points, 25); assert.equal(cell.fact.source, source);
  }
});
test('R10 fix 03: one source status survives an earlier miss and timeout', () => {
  const c = co({ sources: ['not found', 'unavailable', 'found'].map(status => ({ source: 'SEC EDGAR', status, detail: status, at: '2026-01-01' })), facts: [fact('listing (SEC EDGAR)', 'Example exchange', { source: 'SEC EDGAR' }), fact('listing status', 'no listing')] });
  L.reconcileSources(c);
  assert.equal(c.sources.filter(s => s.source === 'SEC EDGAR').length, 1);
  assert.equal(c.sources[0].status, 'found'); assert.equal(c.facts.length, 1);
});
test('R10 fix 03: tied Wikipedia infobox listing becomes a scoring fact', async () => {
  await network(async () => json({ parse: { wikitext: { '*': '{{Infobox company\n| traded_as = {{Example Exchange|VORB}}\n| industry = workflow software\n}}' } } }), async () => {
    const c = co({ wikipediaTitle:'Velvet Orbit', ties: { wikidata: 'Q900001', how: ['official website'] } });
    await L.wikipediaListing(c, 'Velvet Orbit');
    assert.equal(T.scoreCriterion(c, { criterion: 'Ownership', values: ['public company'] }).points, 15);
  });
});

test('R10 fix 03: Wikipedia infobox website establishes identity without Wikidata', async () => {
  await network(async () => json({ parse: { wikitext: { '*': '{{Infobox company\n| traded_as = {{Example Exchange|VORB}}\n| website = {{URL|velvet-orbit-fixture.com}}\n}}' } } }), async () => {
    const c = co({ domain: 'velvet-orbit-fixture.com' }); await L.wikipediaListing(c, c.name);
    assert.equal(T.scoreCriterion(c, { criterion: 'Company type', values: ['listed company'] }).points, 15);
    const other = co({ domain: 'another-fixture.com' }); await L.wikipediaListing(other, other.name); assert.equal(L.listingFact(other), undefined);
  });
});
