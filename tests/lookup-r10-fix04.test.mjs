import test from 'node:test';
import assert from 'node:assert/strict';
import { L, co, page, json, network } from './r10-fixtures.mjs';
test('R10 fix 04: known names are searched even when identity evidence is incomplete', async () => {
  const queries = [];
  await network(async url => { queries.push(new URL(url).searchParams.get('filter[fulltext]')); return json({ data: [] }); }, async () => {
    for (const c of [co(), co({ name: undefined, wikidata: { legalName: 'Copper Halo Limited', countries: [] } }), co({ name: undefined, pages: [page('home', 'Satin Comet | Data software')] })]) {
      await L.gleif(c, undefined); assert.equal(c.sources[0].status, 'not found');
    }
    assert.deepEqual(queries, ['Velvet Orbit', 'Copper Halo Limited', 'Satin Comet']);
  });
});
test('R10 fix 04: known country constrains lookup and a tied legal entity is retained', async () => {
  let country;
  await network(async url => { if (!url.includes('filter[fulltext]')) return json({},404); country = new URL(url).searchParams.get('filter[entity.legalAddress.country]'); return json({ data: [{ attributes: { lei: 'FIXTURE00000000000001', entity: { legalName: { name: 'Velvet Orbit Ltd' }, status: 'ACTIVE', legalAddress: { country: 'GB' } } } }] }); }, async () => {
    const c = co({ regCountry: 'United Kingdom' }); await L.gleif(c, undefined);
    assert.equal(country, 'GB'); assert.equal(c.ties.lei, 'FIXTURE00000000000001');
  });
});
