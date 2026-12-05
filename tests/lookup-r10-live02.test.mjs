import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, json, network } from './r10-fixtures.mjs';
const claim = (value, qualifiers) => ({ mainsnak: { datavalue: { value } }, ...(qualifiers ? { qualifiers } : {}) });
const domain = 'amber-loom-fixture.com';
const entity = (id, extra = {}, site = domain) => ({ id, labels: { en: { value: 'Amber Loom' } }, claims: { P31: [claim({ id: 'Q4830453' })], P856: [claim(`https://${site}/`)], ...extra } });
const exchange = id => claim({ id });
async function resolve(entities, withDomain = true) {
 return network(async url => {
  const u = new URL(url);
  if (u.hostname === 'query.wikidata.org') return json({ results: { bindings: [] } });
  if (u.searchParams.get('list') === 'search') return json({ query: { search: Object.keys(entities).map(title => ({ title })) } });
  if (u.searchParams.get('action') === 'wbsearchentities') return json({ search: Object.keys(entities).map(id => ({ id })) });
  if (u.searchParams.get('props') === 'labels') return json({ entities: { Q920010: { labels: { en: { value: 'Amber Market' } } }, Q920011: { labels: { en: { value: 'Silver Market' } } }, Q920012: { labels: { en: { value: 'Unrelated Market' } } }, Q920020: { labels: { en: { value: 'Workflow software' } } } } });
  return json({ entities });
 }, async () => { const c = co({ name: 'Amber Loom', domain: withDomain ? domain : undefined }); await L.wikidata(c, c.name, c.domain); return c; });
}
test('R10 live 02: exchange-bearing website candidate outranks a thin registry duplicate', async () => {
 const c = await resolve({ Q920001: entity('Q920001', { P5531: [claim('92001')] }), Q920002: entity('Q920002', { P414: [exchange('Q920010')] }) });
 assert.equal(c.ties.wikidata, 'Q920002');
 assert.equal(T.scoreCriterion(c, { criterion: 'Company type', values: ['public company'] }).points, 15);
});
test('R10 live 02: all website-tied exchanges retain their source entity; unrelated sites are excluded', async () => {
 const c = await resolve({ Q920003: entity('Q920003', { P414: [exchange('Q920010')] }), Q920004: entity('Q920004', { P414: [exchange('Q920011')], P452: [claim({ id: 'Q920020' })] }), Q920005: entity('Q920005', { P414: [exchange('Q920012')] }, 'other-amber-fixture.com') });
 assert.equal(c.ties.wikidata, 'Q920004');
 const exchanges = c.facts.filter(f => f.field.startsWith('stock exchange'));
 assert.deepEqual(exchanges.map(f => f.value), ['Amber Market', 'Silver Market']);
 assert.deepEqual(exchanges.map(f => f.url), ['https://www.wikidata.org/wiki/Q920003', 'https://www.wikidata.org/wiki/Q920004']);
});
test('R10 live 02: otherwise the richest duplicate wins, including same-name searches', async () => {
 const entities = { Q920006: entity('Q920006'), Q920007: entity('Q920007', { P452: [claim({ id: 'Q920020' })], P571: [claim({ time: '+2001-01-01T00:00:00Z' })] }) };
 const tied = await resolve(entities, true); assert.equal(tied.ties.wikidata, 'Q920007'); assert.deepEqual(tied.wikidata.industries, ['Workflow software']);
 const ambiguous = await resolve(entities, false); assert.equal(ambiguous.ties.wikidata, undefined); assert.equal(ambiguous.ambiguous.length, 2); assert.equal(ambiguous.facts.length, 0);
});
test('R10 live 02: expired listing claims never make a duplicate currently listed', async () => {
 const c = await resolve({ Q920008: entity('Q920008', { P414: [claim({ id: 'Q920010' }, { P582: [claim({ time: '+2020-01-01T00:00:00Z' })] })] }) });
 assert.equal(L.listingFact(c), undefined);
});
