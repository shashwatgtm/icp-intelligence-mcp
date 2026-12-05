import test from 'node:test';
import assert from 'node:assert/strict';
import { L, json, network } from './r10-fixtures.mjs';

test('R10 fix 01: stalled Wikidata cannot starve website, SEC, feeds, boards or GitHub', async () => {
  const paths = [];
  await network(async (url, opts) => {
    const u = new URL(url); paths.push(u.hostname + u.pathname);
    assert.equal(new Headers(opts.headers).get('User-Agent'), 'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
    if (u.hostname.endsWith('wikidata.org')) return new Promise(() => {});
    if (u.pathname === '/') return new Response('<title>Velvet Orbit | Workflow software</title><p>Velvet Orbit Limited operates workflow software.</p>');
    if (u.pathname === '/robots.txt') return new Response('User-agent: *');
    if (u.hostname === 'www.sec.gov') return json({ data: [] });
    if (u.hostname === 'api.gleif.org') return json({ data: [] });
    return new Response('', { status: 404 });
  }, async () => {
    const start = Date.now();
    const c = await L.companyLookup('Velvet Orbit', 'velvetorbit-fixture.com', { budgetMs: 300 });
    assert.ok(Date.now() - start < 900);
    assert.equal(c.pages[0].title, 'Velvet Orbit | Workflow software');
    for (const part of ['www.sec.gov/files/', 'api.gleif.org/', 'greenhouse.io/', 'api.github.com/', '/feed', '/sitemap.xml']) assert.ok(paths.some(p => p.includes(part)), part);
    const frozen = JSON.stringify(c);
    await new Promise(resolve => setTimeout(resolve, 25));
    assert.equal(JSON.stringify(c), frozen);
  });
});

test('R10 fix 01: fast transient response is retried once with the honest client name', async () => {
  let calls = 0;
  await network(async (_url, opts) => {
    calls++;
    assert.equal(new Headers(opts.headers).get('user-agent'), 'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
    return new Response(calls === 1 ? '' : 'ready', { status: calls === 1 ? 503 : 200 });
  }, async () => {
    const got = await L.getText('https://retry-fixture.com/', { timeoutMs: 250, headers: { 'user-agent': 'ignored' } });
    assert.equal(got.text, 'ready'); assert.equal(calls, 2);
  });
});

test('R10 fix 01: domain-only Wikidata searches the homepage company name and ties its website', async () => {
  let search;
  await network(async url => {
    const u = new URL(url);
    if (u.pathname === '/robots.txt') return new Response('');
    if (u.hostname === 'shortbrand-fixture.com') return new Response('<title>Velvet Orbit | Workflow software</title>');
    if (u.hostname === 'query.wikidata.org') return json({ results: { bindings: [] } });
    if (u.searchParams.get('action') === 'wbsearchentities') { search = u.searchParams.get('search'); return json({ search: [{ id: 'Q900001' }] }); }
    if (u.searchParams.get('props') === 'labels') return json({ entities: {} });
    return json({ entities: { Q900001: { id: 'Q900001', labels: { en: { value: 'Velvet Orbit' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q783794' } } } }], P856: [{ mainsnak: { datavalue: { value: 'https://shortbrand-fixture.com/' } } }] } } } });
  }, async () => {
    const c = await L.companyLookup(undefined, 'shortbrand-fixture.com', { signals: false, edgar: false, gleif: false, budgetMs: 500 });
    assert.equal(search, 'Velvet Orbit'); assert.equal(c.ties.wikidata, 'Q900001');
  });
});

test('R10 fix 01: slow official-site query cannot block a successful name search', async () => {
  await network(async url => {
    const u = new URL(url);
    if (u.hostname === 'query.wikidata.org') return new Promise(() => {});
    if (u.searchParams.get('action') === 'wbsearchentities') return json({ search: [{ id: 'Q900009' }] });
    return json({ entities: { Q900009: { id: 'Q900009', labels: { en: { value: 'Velvet Orbit' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q783794' } } } }], P856: [{ mainsnak: { datavalue: { value: 'https://wd-fast-fixture.com/' } } }] } } } });
  }, async () => {
    const c = { query: 'Velvet Orbit', name: 'Velvet Orbit', domain: 'wd-fast-fixture.com', facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] } };
    const start = Date.now(); await L.wikidata(c, c.name, c.domain);
    assert.equal(c.ties.wikidata, 'Q900009'); assert.ok(Date.now() - start < 1000);
  });
});
