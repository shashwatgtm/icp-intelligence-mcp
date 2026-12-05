// Uniqueness rebuild round 8 (4 Dec 2026): ICP red team round 5 fixes, tested offline with recorded style responses.
// Real company names are used only where the red team named the case; every figure here is a test value.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const L = require('../dist/lookup.js');
const T = require('../dist/lookup-tools.js');
const S = require('../dist/signals.js');
globalThis.__HELIX_DNS__ = async () => [{ address: '93.184.216.34', family: 4 }];
const json = (o) => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
const at = new Date().toISOString();
const co = (extra = {}) => ({ query: 'x.io', domain: 'x.io', name: 'X', facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] }, ...extra });
const wdFact = (field, value) => ({ field, value, source: 'Wikidata', url: 'https://www.wikidata.org/wiki/Q1', fetched_at: at });

test('round 8 (R13): a domain resolves through its exact Wikidata official website even when the name search misses it', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = decodeURIComponent(String(url));
    if (u.includes('query.wikidata.org') && u.includes('wdt:P856')) return json({ results: { bindings: [{ item: { value: 'http://www.wikidata.org/entity/Q119718658' } }] } });
    if (u.includes('wbsearchentities')) return json({ search: [{ id: 'Q131' }] });
    if (u.includes('wbgetentities') && u.includes('Q119718658')) return json({ entities: {
      Q131: { id: 'Q131', labels: { en: { value: 'mistral' } }, claims: {} },
      Q119718658: { id: 'Q119718658', labels: { en: { value: 'Mistral AI' } }, descriptions: { en: { value: 'French artificial intelligence company' } }, claims: { P856: [{ mainsnak: { datavalue: { value: 'https://mistral.ai/' } } }], P1128: [{ mainsnak: { datavalue: { value: { amount: '+1000' } } }, qualifiers: { P585: [{ datavalue: { value: { time: '+2026-07-01T00:00:00Z' } } }] } }] } },
    } });
    if (u.includes('wbgetentities')) return json({ entities: {} });
    return new Response('no', { status: 404 });
  };
  try {
    const c = co({ query: 'mistral.ai', domain: 'mistral.ai', name: undefined });
    await L.wikidata(c, undefined, 'mistral.ai');
    assert.equal(c.wikidata?.id, 'Q119718658');
    assert.match(c.facts.find(f => f.field === 'employees').value, /1,000 \(as of 2026\)/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 8 (I08 R14): an industry fact answers a criterion with industry values, whatever it is called', () => {
  const c = co({ facts: [wdFact('description', 'British IT Company')] });
  for (const criterion of ['Company focus', 'Who we sell to', 'Market']) {
    const cell = T.scoreCriterion(c, { criterion, importance: 'critical', values: ['IT services firm'] });
    assert.equal(cell.missing, undefined, criterion);
    assert.equal(cell.matched, 'IT services firm', criterion);
  }
});

test('round 8 (R21 Figma): a value scores only when the fetched text supports it', () => {
  const c = co({ facts: [wdFact('description', 'American software company')] });
  const narrow = T.scoreCriterion(c, { criterion: 'Industry', importance: 'critical', values: ['developer tools'] });
  assert.match(narrow.missing, /no evidence/i);
  assert.equal(narrow.points, undefined, '"software company" does not support or contradict "developer tools"');
  const broad = T.scoreCriterion(c, { criterion: 'Industry', importance: 'critical', values: ['developer tools', 'software'] });
  assert.equal(broad.matched, 'software');
  assert.equal(T.industrySupports('American software company', 'developer tools'), 0);
  assert.equal(T.industrySupports('financial technology company', 'fintech'), 1);
  assert.equal(T.industrySupports('payments company', 'payments'), 2);
});

test('round 8 (R21 Endava): each industry fact is shown with its own source, and the supporting fact is cited', () => {
  const c = co({ facts: [
    { field: 'SEC industry code', value: '7371 Services-Computer Programming Services', source: 'SEC EDGAR', url: 'https://www.sec.gov/', fetched_at: at },
    wdFact('description', 'British IT Company'),
  ] });
  const cell = T.scoreCriterion(c, { criterion: 'Industry', importance: 'critical', values: ['IT company'] });
  assert.equal(cell.fact.source, 'Wikidata', 'the description holds the words, so Wikidata is cited');
  assert.match(cell.shown, /^Wikidata description: British IT Company; SEC industry code: 7371/);
});

test('round 8 (fix 6): region words and phrases expand to their countries', () => {
  assert.ok(T.locationQs('Western Europe').includes('Q142'));
  assert.ok(T.locationQs('Western Europe').includes('Q145'));
  assert.ok(T.locationQs('Africa').includes('Q1033'));
  assert.ok(T.locationQs('Europe').includes('Q183'));
  assert.deepEqual(T.locationQs('across the UK & Ireland').sort(), ['Q145', 'Q27'].sort());
  assert.deepEqual(T.locationQs('Mars'), []);
});

test('round 8 (I03): posting text is read before a board is called not tied; the Lovable protection stays', async () => {
  const realFetch = globalThis.fetch;
  const dept = json({ departments: [{ name: 'Engineering', jobs: [1, 2, 3].map(i => ({ id: i, title: 'Engineer', location: { name: 'Remote' }, company_name: 'Chainguard' })) }] });
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes('boards/chainguard/departments')) return dept.clone();
    if (u.includes('boards/chainguard/jobs?content=true')) return json({ jobs: [{ id: 1, content: '&lt;p&gt;Join us at chainguard.dev to secure the software supply chain.&lt;/p&gt;' }] });
    return new Response('no', { status: 404 });
  };
  try {
    const c = co({ query: 'chainguard.dev', domain: 'chainguard.dev', name: 'Chainguard', hints: { boards: [], feeds: [] } });
    await S.jobBoards(c, 'chainguard.dev', 'Chainguard');
    assert.equal(c.hiring?.total, 3);
    assert.match(c.hiring.how, /its postings name chainguard\.dev/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 8 (I03 on the draft): a posting that names the domain only in a link still ties the board', async () => {
  assert.equal(S.postingText(undefined, '<p>Read our <a href="https://www.chainguard.dev/unchained">blog</a>.</p>'), 'chainguard.dev  Read our  blog .');
  assert.match(S.postingText('Plain words only', '<a href="https://jobs.example.org/x">apply</a>'), /^example\.org Plain words only$|^jobs\.example\.org Plain words only$/);
  const realFetch = globalThis.fetch;
  const dept = json({ departments: [{ name: 'Engineering', jobs: [1, 2].map(i => ({ id: i, title: 'Engineer', location: { name: 'Remote' }, company_name: 'Chainguard' })) }] });
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes('boards/chainguard/departments')) return dept.clone();
    if (u.includes('boards/chainguard/jobs?content=true')) return json({ jobs: [{ id: 1, content: '&lt;p&gt;See &lt;a href=&quot;https://www.chainguard.dev/careers&quot;&gt;our careers page&lt;/a&gt;.&lt;/p&gt;' }] });
    return new Response('no', { status: 404 });
  };
  try {
    const c = co({ query: 'chainguard.dev', domain: 'chainguard.dev', name: 'Chainguard', hints: { boards: [], feeds: [] } });
    await S.jobBoards(c, 'chainguard.dev', 'Chainguard');
    assert.equal(c.hiring?.total, 2);
  } finally { globalThis.fetch = realFetch; }
});

test('round 8 (R17): a context word in the homepage headline is enough; the law firm context still fails', () => {
  assert.equal(L.contextFits('Banking for ambitious companies. Business checking.', 'business banking fraud monitoring', 'Mercury: banking for ambitious companies'), true);
  assert.equal(L.contextFits('Banking for ambitious companies. Pay contractors.', 'contract review AI for law firms', 'Mercury: banking for ambitious companies'), false);
});

test('round 8 (R21 Mistral, S9 Endava, R12): partial scores rank by coverage; homepage words must agree; many accounts get a shorter budget', () => {
  const src = require('node:fs').readFileSync(new URL('../dist/lookup-tools.js', import.meta.url), 'utf8');
  assert.match(src, /facts cover \$\{Math\.round\(r\.cover \* 100\)\}% of the weight/);
  assert.match(src, /do not agree with what Wikidata says it is/);
  assert.match(src, /budgetMs: withDomain\.length >= 3 \? 4500 : 6000/);
});

test('round 8 (N3 timing): a large sitemap is read entry by entry, fast, and an entry never takes the next entry\'s date', () => {
  const big = '<urlset>' + Array.from({ length: 40000 }, (_, i) => `<url><loc>https://x.io/p${i}</loc></url>`).join('') + '<url><loc>https://x.io/last</loc><lastmod>2026-11-30</lastmod></url></urlset>';
  const t0 = Date.now();
  const got = S.sitemapEntries(big, 'url');
  assert.ok(Date.now() - t0 < 500, `took ${Date.now() - t0} ms`);
  assert.equal(got.length, 40001);
  assert.equal(got[0].mod, undefined, 'the first entry has no lastmod of its own');
  assert.equal(got[40000].mod, '2026-11-30');
  assert.deepEqual(S.sitemapEntries('<sitemapindex><sitemap><loc>https://x.io/blog.xml</loc><lastmod>2026-12-01</lastmod></sitemap></sitemapindex>', 'sitemap'), [{ loc: 'https://x.io/blog.xml', mod: '2026-12-01' }]);
});

test('round 8 (R17 Mercury): the growth advice names the team with the most new roles, the same team the first step names', () => {
  const src = require('node:fs').readFileSync(new URL('../dist/lookup-tools.js', import.meta.url), 'utf8');
  assert.match(src, /const top = h\.recentTeams\[0\]\?\.\[0\] \|\| h\.teams\[0\]\[0\]/);
  assert.match(src, /The team with the most new roles in 30 days is/);
  assert.doesNotMatch(src, /The team that is growing fastest is where/);
  const lk = require('node:fs').readFileSync(new URL('../dist/lookup.js', import.meta.url), 'utf8');
  assert.match(lk, /no English label on Wikidata/);
});
