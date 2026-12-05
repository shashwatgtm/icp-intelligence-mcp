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

test('R9 fix 7: dated newsroom, filing, hiring and cloud partner facts score AI investment', () => {
  const k = { criterion: 'AI investment', importance: 'critical', values: ['yes'] };
  const evidence = [
    { ...fact('expansion', `"Amber invests in AI infrastructure" (published ${day})`, 'https://amber.test/news/compute'), source: 'Company newsroom' },
    { ...fact('material agreement', `SEC 8-K filed ${day}: Amber commits funding to artificial intelligence infrastructure.`, 'https://filings.test/1'), source: 'SEC EDGAR' },
    { ...fact('hiring', `3 AI roles first published on its job board, newest ${day}`, 'https://jobs.test/amber'), source: 'Greenhouse job board' },
  ];
  for (const f of evidence) {
    const cell = T.scoreCriterion(co({ news: [f] }), k);
    assert.equal(cell.points, 25, f.source);
    assert.equal(cell.fact.url, f.url);
  }
  const cloud = T.scoreCriterion(co({ pages: [page('partners', 'Amber partners with a cloud provider to deploy AI infrastructure.', { dates: [day] })] }), k);
  assert.equal(cloud.points, 25);
  assert.equal(cloud.fact.url, 'https://amber.test/partners');
  for (const f of [fact('news', 'Amber invests in AI'), fact('news', 'Amber invests in AI (published 2020-01-01)'), fact('news', `Amber has no AI investment (published ${day})`)]) {
    const cell = T.scoreCriterion(co({ news: [f] }), k);
    assert.ok(cell.points === undefined || cell.points === 0);
  }
  assert.match(T.scoreCriterion(co({ facts: [fact('industry', 'artificial intelligence')] }), k).missing, /no evidence/i);
});

test('R9 fix 7: a tied job board preserves a dated AI hiring burst', async () => {
  const original = globalThis.fetch, dns = globalThis.__HELIX_DNS__;
  globalThis.__HELIX_DNS__ = async () => [{ address: '93.184.216.34', family: 4 }];
  globalThis.fetch = async url => String(url).includes('api.ashbyhq.com')
    ? new Response(JSON.stringify({ jobs: [1, 2, 3].map(i => ({ title: `AI Engineer ${i}`, department: 'Engineering', location: 'Remote', publishedAt: at })) }), { headers: { 'content-type': 'application/json' } })
    : new Response('missing', { status: 404 });
  try {
    const c = co({ hints: { boards: [{ board: 'Ashby', slug: 'amber-r9' }], feeds: [] } });
    await S.jobBoards(c, 'amber.test', 'Amber Systems');
    const cell = T.scoreCriterion(c, { criterion: 'AI investment', importance: 'critical', values: ['yes'] });
    assert.equal(cell.points, 25);
    assert.match(cell.shown, /3 AI roles/);
  } finally { globalThis.fetch = original; globalThis.__HELIX_DNS__ = dns; }
});

test('R9 fix 7: scoring requests dated source pages and filing content', async () => {
  const original = L.companyLookup;
  let options;
  L.companyLookup = async (_n, _d, o) => { options = o; return co(); };
  try {
    await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [{ criterion: 'AI investment', values: ['yes'] }] });
    assert.ok(options.pages.includes('news'));
    assert.ok(options.pages.includes('partners'));
    assert.equal(options.datedEvidence, true);
    assert.ok(options.budgetMs < 8000);
  } finally { L.companyLookup = original; }
});

test('R9 fix 7: tied filing document supplies its own dated AI evidence and URL', async () => {
  const original = globalThis.fetch;
  const doc = 'https://www.sec.gov/Archives/edgar/data/900111/000090011126000001/initiative.htm';
  globalThis.fetch = async url => String(url).includes('/submissions/')
    ? new Response(JSON.stringify({ name: 'Amber Systems', sic: '7372', sicDescription: 'Prepackaged software', filings: { recent: { form: ['8-K'], filingDate: [day], items: ['1.01'], accessionNumber: ['0000900111-26-000001'], primaryDocument: ['initiative.htm'] } } }), { headers: { 'content-type': 'application/json' } })
    : String(url) === doc ? new Response('<p>Amber Systems commits funding to artificial intelligence infrastructure.</p>') : new Response('missing', { status: 404 });
  try {
    const c = co({ wikidata: { cik: '900111', industries: [], countries: [], listed: [] } });
    await L.edgar(c, 'Amber Systems', true);
    const cell = T.scoreCriterion(c, { criterion: 'AI investment', importance: 'critical', values: ['yes'] });
    assert.equal(cell.points, 25);
    assert.equal(cell.fact.url, doc);
  } finally { globalThis.fetch = original; }
});

test('R9 fix 9: shared region expansion covers requested countries in scoring and search', async () => {
  const pairs = [['EMEA', 'Nigeria', 'Q1033'], ['EMEA', 'Kenya', 'Q114'], ['Middle East', 'Lebanon', 'Q822'], ['Africa', 'Libya', 'Q1016'], ['North Africa', 'Sudan', 'Q1049'], ['Southeast Asia', 'Myanmar', 'Q836'], ['Nordics', 'Iceland', 'Q189'], ['DACH', 'Austria', 'Q40'], ['Western Europe', 'France', 'Q142'], ['UK', 'United Kingdom', 'Q145'], ['India', 'India', 'Q668'], ['US', 'United States', 'Q30']];
  for (const [region, country, q] of pairs) {
    assert.ok(T.locationQs(region).includes(q), region);
    assert.ok(T.locationCountries(region).includes(country), region);
    const cell = T.scoreCriterion(co({ facts: [fact('country', country)], wikidata: { countries: [country] } }), { criterion: 'Region', importance: 'critical', values: [region] });
    assert.equal(cell.points, 25, `${region}: ${country}`);
  }
  assert.equal(T.locationCountries('Africa').length, 54);
  assert.deepEqual(T.locationCountries('DACH'), ['Germany', 'Austria', 'Switzerland']);
  assert.deepEqual(T.locationQs('U.S.'), ['Q30']);
  assert.deepEqual(T.locationQs('U.K.'), ['Q145']);
  const original = L.companyLookup;
  L.companyLookup = async () => co({ facts: [fact('country', 'Nigeria')], wikidata: { countries: ['Nigeria'] } });
  try {
    const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [{ criterion: 'Region', values: ['EMEA'] }] });
    assert.match(answer.text, /Region expansion/);
    assert.match(answer.text, /EMEA:[^\n]*Nigeria[^\n]*Kenya/);
  } finally { L.companyLookup = original; }
});

test('R9 fix 10: every displayed industry fact cites its own source URL', async () => {
  const original = L.companyLookup;
  L.companyLookup = async () => co({ facts: [
    { ...fact('description', 'British IT company', 'https://www.wikidata.org/wiki/Q900201'), source: 'Wikidata' },
    { ...fact('SEC industry code', '7371 Services-Computer Programming Services', 'https://filings.test/amber-sector'), source: 'SEC EDGAR' },
  ] });
  try {
    const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [{ criterion: 'Industry', values: ['IT company'] }] });
    const row = answer.text.split('\n').find(s => s.startsWith('| Industry |'));
    assert.match(row, /Wikidata description: British IT company[^;]+\(https:\/\/www.wikidata.org\/wiki\/Q900201\)/);
    assert.match(row, /SEC industry code: 7371 Services-Computer Programming Services[^;]+\(https:\/\/filings.test\/amber-sector\)/);
  } finally { L.companyLookup = original; }
});

test('R9 fix 11: computed weights and points are labelled as calculations', () => {
  const draft = '# ICP Scoring Model\n\n## Scoring Criteria & Weights\n\n### Scoring Matrix\n\n| Criterion | Weight | Points |\n|---|---|---|\n| Industry | 25 | 25 |\n';
  const answer = T.trimToCore('icp_scoring_model', draft);
  assert.match(answer, /^## Calculated scoring model/);
  assert.match(answer, /Weights and points are calculated by the tool/);
  assert.match(answer, /\| Industry \| 25 \| 25 \|/);
  assert.doesNotMatch(answer, /^## From your typed inputs/m);
});

test('R9 fix 8: customer overlap, job stack and filing sector explain a strong peer; stack alone is weak', () => {
  const reference = co({ pages: [page('customers', '', { customers: ['Citrine Bank', 'Onyx Insurance'] })], tech: [fact('job board in use', 'Ashby')], facts: [{ ...fact('SEC industry code', '7372 Prepackaged software'), source: 'SEC EDGAR' }] });
  const peer = co({ domain: 'basalt.test', name: 'Basalt Systems', pages: [page('customers', '', { url: 'https://basalt.test/customers', customers: ['Citrine Bank', 'Onyx Insurance'] })], tech: [fact('job board in use', 'Ashby', 'https://basalt.test/jobs')], facts: [{ ...fact('SEC industry code', '7372 Prepackaged software', 'https://filings.test/basalt'), source: 'SEC EDGAR' }] });
  const match = T.compareLookalikeEvidence(reference, peer);
  assert.equal(match.strong, true);
  assert.match(match.reasons.join('\n'), /Citrine Bank.*Onyx Insurance/);
  assert.match(match.reasons.join('\n'), /same job board stack: Ashby/);
  assert.match(match.reasons.join('\n'), /same filings sector: 7372/);
  assert.match(match.reasons.join('\n'), /https:\/\/basalt.test\/customers/);
  const weak = T.compareLookalikeEvidence(reference, co({ tech: [fact('job board in use', 'Ashby')] }));
  assert.equal(weak.strong, false);
  assert.match(weak.why, /job board.*alone/i);
});

test('R9 fix 8: company customer logos provide named customer evidence', () => {
  assert.deepEqual(L.customerNamesFromHtml('<img alt="Citrine Bank logo"><img alt="Onyx Insurance logo"><img alt="Logo"><img alt="Citrine Bank logo">'), ['Citrine Bank', 'Onyx Insurance']);
});

test('R9 fix 8: same-sector discovery returns a corroborated peer without industry tags', async () => {
  const lookup = L.companyLookupOrGuess, web = L.website, get = L.getText, live = S.liveSite;
  const ref = co({ facts: [{ ...fact('SEC industry code', '7372 Prepackaged software'), source: 'SEC EDGAR' }], tech: [fact('job board in use', 'Ashby')] });
  const peer = co({ name: 'Basalt Systems', domain: 'basalt-r9.test', wikidata: { cik: '900222' }, tech: [fact('job board in use', 'Ashby', 'https://basalt-r9.test/jobs')], pages: [page('home', 'Workflow tools', { url: 'https://basalt-r9.test/' })] });
  L.companyLookupOrGuess = async name => name === 'Basalt Systems' ? structuredClone(peer) : structuredClone(ref);
  L.website = async () => '';
  L.getText = async url => ({ ok: true, status: 200, url, text: String(url).includes('SIC=7372') ? '<table><tr><td><a href="/cgi-bin/browse-edgar?CIK=900222">0000900222</a></td><td>Basalt Systems</td></tr></table>' : '{}' });
  S.liveSite = async url => ({ ok: true, url, why: '' });
  try {
    const answer = await T.lookupSection('lookalike_signal_generator', { best_customer_domain: 'amber.test', count: 3 });
    assert.match(answer.text, /Basalt Systems: \[basalt-r9.test\]/);
    assert.match(answer.text, /same filings sector: 7372/);
    assert.match(answer.text, /same job board stack: Ashby/);
    assert.doesNotMatch(answer.text, /Real lookalike companies:\*\* MISSING/);
  } finally { L.companyLookupOrGuess = lookup; L.website = web; L.getText = get; S.liveSite = live; }
});

test('R9 fix 8: two shared named customers discover a peer from recent public lookups', async () => {
  const lookup = L.companyLookupOrGuess, web = L.website, get = L.getText, live = S.liveSite;
  const customers = ['Quartz Freight', 'Jasper Retail'];
  L.rememberPublicCompany(co({ domain: 'slate-r9.test', name: 'Slate Systems', pages: [page('customers', '', { customers, url: 'https://slate-r9.test/customers' })] }));
  L.companyLookupOrGuess = async () => co({ pages: [page('customers', '', { customers })] });
  L.website = async () => '';
  L.getText = async url => ({ ok: false, status: 404, url, text: '' });
  S.liveSite = async url => ({ ok: true, url, why: '' });
  try {
    const answer = await T.lookupSection('lookalike_signal_generator', { best_customer_domain: 'amber.test' });
    assert.match(answer.text, /Slate Systems: \[slate-r9.test\]/);
    assert.match(answer.text, /shared named customers: Quartz Freight, Jasper Retail/);
  } finally { L.companyLookupOrGuess = lookup; L.website = web; L.getText = get; S.liveSite = live; }
});

test('R9 budget: Wikidata stops within three seconds when a source never answers', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Promise(() => {});
  const started = Date.now(), c = co();
  try {
    await L.wikidata(c, 'Amber Systems', 'amber.test');
    assert.ok(Date.now() - started < 3500);
    assert.match(c.sources.map(s => s.detail).join(' '), /3 second.*budget/);
  } finally { globalThis.fetch = original; }
});

test('R9 budget: whole tool returns could not check before eight seconds', async () => {
  const original = L.companyLookupOrGuess;
  L.companyLookupOrGuess = async () => new Promise(() => {});
  const started = Date.now();
  try {
    const answer = await T.lookupSection('lookalike_signal_generator', { best_customer_domain: 'amber.test' });
    assert.ok(Date.now() - started < 8000);
    assert.match(answer.text, /could not check.*time budget/i);
  } finally { L.companyLookupOrGuess = original; }
});

test('R9 fix 1: opaque funding, hiring, listing and technology values remain no evidence', () => {
  const cases = [
    [co({ funding: { stage: 'Seed', text: 'Seed funding', date: day, url: 'https://amber.test/news/seed', source: 'Company feed', at } }), 'Funding maturity', 'strategic investor backing'],
    [co({ hiring: { total: 10, teams: [['Engineering', 10]], recent30: 5, url: 'https://jobs.test/amber', board: 'Ashby', at } }), 'Hiring diversity', 'international'],
    [co({ facts: [fact('listing (SEC EDGAR)', 'Exchange: AMBR')] }), 'Public listing', 'liquid'],
    [co({ tech: [fact('technology seen on homepage', 'HubSpot')] }), 'Uses HubSpot', 'mature deployment'],
  ];
  for (const [c, criterion, value] of cases) {
    const cell = T.scoreCriterion(c, { criterion, values: [value] });
    assert.equal(cell.points, undefined, criterion);
    assert.match(cell.missing, /no evidence/i, criterion);
  }
});

test('R9 fix 1: overlapping employee bands are unknown; disjoint bands contradict', () => {
  const c = co({ regEmployees: { low: 200, text: '200 to 499', year: 2026 }, facts: [fact('employees (register)', '200 to 499 (2026)')] });
  const overlap = T.scoreCriterion(c, { criterion: 'Company size', values: ['300-600'] });
  assert.equal(overlap.points, undefined);
  assert.match(overlap.missing, /no evidence/i);
  assert.equal(T.scoreCriterion(c, { criterion: 'Company size', values: ['500-1000'] }).points, 0);
  assert.equal(T.scoreCriterion(c, { criterion: 'Company size', importance: 'critical', values: ['100-600'] }).points, 25);
});
