import test from 'node:test';
import assert from 'node:assert/strict';
import { L, co, day, json, network } from './r10-fixtures.mjs';
const rows = { 0: { cik_str: 90001, title: 'Velvet Orbit Inc.', ticker: 'VORB' }, 1: { cik_str: 90002, title: 'Copper Halo Ltd', ticker: 'CHLO' } };
const sub = (name, website) => ({ name, website, addresses: { business: { stateOrCountry: 'CA' } }, exchanges: ['Nasdaq'], tickers: ['VORB'], filings: { recent: { form: ['10-K'], filingDate: [day] } } });

test('R10 fix 02: exact SEC name, country and recent filings establish a listing without Wikidata', async () => {
  const seen = [];
  await network(async url => { seen.push(url); return json(url.includes('company_tickers.json') ? rows : sub('Velvet Orbit Inc.', '')); }, async () => {
    const c = co({regCountry:'United States'}); await L.edgar(c, 'Velvet Orbit');
    assert.equal(c.ties.cik, '90001'); assert.equal(c.secListed, true);
    assert.ok(c.ties.how.some(h => h.includes('exact registrant name')));
    assert.ok(seen.some(u => u === 'https://www.sec.gov/files/company_tickers.json'));
  });
});
test('R10 fix 02: ticker requires the submissions website; an unrelated website is rejected', async () => {
  await network(async url => json(url.includes('company_tickers.json') ? rows : sub('Copper Halo Ltd', 'https://copper-halo-fixture.com')), async () => {
    const tied = co({ name: 'CHLO', domain: 'copper-halo-fixture.com' }); await L.edgar(tied, 'CHLO');
    assert.equal(tied.ties.cik, '90002');
    const other = co({ name: 'CHLO', domain: 'different-fixture.com' }); await L.edgar(other, 'CHLO');
    assert.equal(other.ties.cik, undefined);
  });
});
