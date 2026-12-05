import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const T = require('../dist/lookup-tools.js');
const L = require('../dist/lookup.js');
const S = require('../dist/signals.js');
const at = new Date().toISOString();
const day = at.slice(0, 10);
const co = (extra = {}) => ({ query: 'amber.test', domain: 'amber.test', name: 'Amber Systems', facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] }, ...extra });
const fact = (field, value, url = 'https://amber.test/about') => ({ field, value, url, source: 'Company website', fetched_at: at });
const page = (kind, description, extra = {}) => ({ kind, description, title: '', blocks: [], dates: [], url: `https://amber.test/${kind}`, fetched_at: at, ...extra });

test('R9 fix 1: unsupported industry is no evidence; explicit contradiction is zero', () => {
  const unknown = T.scoreCriterion(co({ facts: [fact('description', 'software company')] }), { criterion: 'Industry', importance: 'critical', values: ['developer tools'] });
  assert.match(unknown.missing, /no evidence/i);
  assert.equal(unknown.points, undefined);
  const contrary = T.scoreCriterion(co({ facts: [fact('employees', '120')] }), { criterion: 'Employee count', importance: 'critical', values: ['500-1000'] });
  assert.equal(contrary.points, 0);
  assert.equal(contrary.missing, undefined);
});

test('R9 fix 1: no evidence contributes neither points nor weight nor tier', async () => {
  const original = L.companyLookup;
  L.companyLookup = async () => co({ facts: [fact('description', 'software company'), fact('employees', '120')] });
  try {
    const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [
      { criterion: 'Industry', importance: 'critical', values: ['developer tools'] },
      { criterion: 'Employee count', importance: 'important', values: ['100-200'] },
    ] });
    assert.match(answer.text, /Partial score: 15 of 15/);
    assert.match(answer.text, /38% of the weight/);
    assert.match(answer.text, /No tier/);
    assert.match(answer.text, /Industry[^\n]+no evidence[^\n]+left out/);
  } finally { L.companyLookup = original; }
});

test('R9 fix 3: perfect critical partial fit ranks above a fully covered tier D account', async () => {
  const original = L.companyLookup;
  L.companyLookup = async (_name, domain) => domain === 'amber.test'
    ? co({ facts: [fact('industry', 'developer tools')] })
    : co({ name: 'Basalt Systems', domain, facts: [fact('employees', '20'), fact('founded', '1980')], funding: { stage: 'Seed', text: 'Seed funding', date: day, url: 'https://basalt.test/news', source: 'Company feed', at } });
  try {
    const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['basalt.test', 'amber.test'], scoring_criteria: [
      { criterion: 'Industry', importance: 'critical', values: ['developer tools'] },
      { criterion: 'Employee count', importance: 'important', values: ['100-200'] },
      { criterion: 'Founded', importance: 'important', values: ['after 2020'] },
      { criterion: 'Funding', importance: 'important', values: ['Series B'] },
    ] });
    assert.match(answer.text, /Ranking from public facts:\*\* 1\. Amber Systems \(25 of 25, 100%/);
    assert.match(answer.text, /facts cover 36% of the weight/);
    assert.match(answer.text, /2\. Basalt Systems \(0 of 45, 0%, tier D/);
  } finally { L.companyLookup = original; }
});

test('R9 fix 2: name and values route credit and usage based pricing to pricing evidence', () => {
  for (const value of ['credit based', 'usage based']) {
    const criterion = { criterion: 'Business model', importance: 'critical', values: [value] };
    const c = co({ facts: [fact('industry', 'credit services')], pages: [page('pricing', `Our ${value.replace(' ', '-')} pricing scales with consumption.`)] });
    assert.equal(T.scoreCriterion(c, criterion).points, 25);
    assert.equal(T.scoreCriterion(c, criterion).fact.url, 'https://amber.test/pricing');
    assert.match(T.scoreCriterion(co({ facts: [fact('industry', 'credit services')] }), criterion).missing, /no evidence/i);
  }
});

test('R9 fix 2: who they sell to uses customer evidence and requests customer pages', async () => {
  const k = { criterion: 'Who they sell to', importance: 'critical', values: ['banks', 'insurers'] };
  assert.match(T.scoreCriterion(co({ facts: [fact('industry', 'banking')] }), k).missing, /no evidence/i);
  const c = co({ facts: [fact('industry', 'software')], pages: [page('customers', 'Our customers include banks and insurers.')] });
  const cell = T.scoreCriterion(c, k);
  assert.equal(cell.points, 25);
  assert.equal(cell.fact.url, 'https://amber.test/customers');
  const original = L.companyLookup;
  let options;
  L.companyLookup = async (_n, _d, o) => { options = o; return c; };
  try {
    await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [k, { criterion: 'Pricing', values: ['usage based'] }] });
    assert.ok(options.pages.includes('customers'));
    assert.ok(options.pages.includes('pricing'));
    assert.ok(options.maxPages > 0);
  } finally { L.companyLookup = original; }
});

test('R9 fix 4: canonical URLs and normalized titles deduplicate across feed, listing and page', () => {
  const news = [
    { ...fact('funding', `"Amber raises Series B!" (posted ${day} on its own feed)`, 'https://www.amber.test/news/round/?utm_source=feed#top'), source: 'Company feed' },
    { ...fact('funding', `"Amber raises Series B" (published ${day} on its newsroom)`, 'https://amber.test/news'), source: 'Company newsroom', listing: true },
    { ...fact('funding', `"Round completed" (published ${day})`, 'http://amber.test/news/round'), source: 'Company page' },
    { ...fact('product launch', `"New billing console launched" (published ${day} on its newsroom)`, 'https://amber.test/news'), source: 'Company newsroom', listing: true },
  ];
  const triggers = T.triggersOf(co({ news }));
  assert.equal(triggers.length, 2);
  assert.equal(triggers.reduce((n, t) => n + t.points, 0), 25);
  assert.equal(L.canonicalNewsUrl('https://www.amber.test/news/round/?utm_campaign=x&item=2#top'), 'amber.test/news/round?item=2');
});

test('R9 fix 5: article title or body types a trigger, never its URL words', async () => {
  const original = globalThis.fetch, dns = globalThis.__HELIX_DNS__;
  globalThis.__HELIX_DNS__ = async () => [{ address: '93.184.216.34', family: 4 }];
  globalThis.fetch = async url => {
    const u = String(url);
    if (u.endsWith('/robots.txt')) return new Response('User-agent: *\nAllow: /');
    if (u.endsWith('/sitemap.xml')) return new Response(`<urlset><url><loc>https://citrine.test/news/raises-series-b</loc><lastmod>${day}</lastmod></url><url><loc>https://citrine.test/news/update-24</loc><lastmod>${day}</lastmod></url></urlset>`);
    if (u.endsWith('/raises-series-b')) return new Response(`<title>Citrine partners with Amber</title><time datetime="${day}"></time>`);
    if (u.endsWith('/update-24')) return new Response(`<title>Company update</title><p>Citrine acquires Basalt Systems.</p><time datetime="${day}"></time>`);
    return new Response('missing', { status: 404 });
  };
  try {
    const c = co({ domain: 'citrine.test', name: 'Citrine Systems' });
    await S.siteActivity(c, 'citrine.test');
    assert.deepEqual(T.triggersOf(c).map(t => [t.kind, t.points]), [['partnership', 5], ['acquisition', 15]]);
    assert.equal(c.funding, undefined);
    assert.doesNotMatch(c.news.map(n => n.value).join('\n'), /address reads as|page \/news/);
  } finally { globalThis.fetch = original; globalThis.__HELIX_DNS__ = dns; }
});

test('R9 fix 5: fictional personal names in titles or URL slugs are excluded', () => {
  // Zorven Pellix is a made-up person used only to exercise filtering.
  const c = co({ news: [
    fact('funding', `"CEO Zorven Pellix announces funding" (posted ${day})`),
    fact('partnership', `"New strategic partnership" (posted ${day})`, 'https://amber.test/news/meet-zorven-pellix'),
    fact('partnership', `"New strategic partnership" (posted ${day})`, 'https://amber.test/authors/zorven-pellix'),
  ] });
  assert.deepEqual(T.triggersOf(c), []);
  assert.equal(L.namesPersonUrl('https://amber.test/news/ceo-zorven-pellix'), true);
  assert.equal(L.namesPersonUrl('https://amber.test/news/new-billing-console'), false);
});

test('R9 fix 6: timeout means could not check, never website not live', async () => {
  const get = L.getText, lookup = L.companyLookupOrGuess, web = L.website;
  L.getText = async url => ({ ok: false, status: 0, text: '', url, error: 'timed out' });
  try {
    const live = await S.liveSite('https://basalt.test/');
    assert.equal(live.unconfirmed, true);
    assert.match(live.why, /could not check.*timed out/);
    L.companyLookupOrGuess = async () => co({ wikidata: { id: 'Q900101', industries: ['workflow orchestration'], industryIds: ['Q900102'], countryIds: [], countries: [] } });
    L.website = async () => '';
    L.getText = async url => String(url).includes('query.wikidata.org')
      ? { ok: true, status: 200, url, text: JSON.stringify({ results: { bindings: [{ item: { value: 'http://www.wikidata.org/entity/Q900103' }, itemLabel: { value: 'Basalt Systems' }, site: { value: 'https://basalt.test/' }, n: { value: '1' } }] } }) }
      : { ok: false, status: 0, url, text: '', error: 'timed out' };
    const answer = await T.lookupSection('lookalike_signal_generator', { best_customer_domain: 'amber.test' });
    assert.match(answer.text, /could not check/i);
    assert.doesNotMatch(answer.text, /website not live|have no live website/);
  } finally { L.getText = get; L.companyLookupOrGuess = lookup; L.website = web; }
});
