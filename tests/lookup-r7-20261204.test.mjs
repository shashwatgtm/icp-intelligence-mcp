// Uniqueness rebuild round 7 (4 Dec 2026): ICP red team round 4 fixes, tested offline with recorded style responses.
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

test('round 7 (I04 critical): a guessed board that carries the name but whose roles are in another country is not tied, and no count is printed', async () => {
  const realFetch = globalThis.fetch;
  const board = (places) => json({ departments: [{ name: 'Retail', jobs: places.map((p, i) => ({ id: i + 1, title: 'Store assistant', location: { name: p }, company_name: 'Lovable' })) }] });
  let places = ['Milano', 'Roma', 'Torino', 'Bologna'];
  globalThis.fetch = async (url) => String(url).includes('boards-api.greenhouse.io/v1/boards/lovable/departments') ? board(places) : new Response('no', { status: 404 });
  try {
    const c = co({ query: 'lovable.dev', domain: 'lovable.dev', name: 'Lovable', wikidata: { countries: ['Sweden'] }, hints: { boards: [], feeds: [] } });
    await S.jobBoards(c, 'lovable.dev', 'Lovable');
    assert.equal(c.hiring, undefined, 'no count from a board tied on its name alone');
    assert.equal(c.facts.find(f => f.field === 'open roles'), undefined);
    assert.match(c.sources[0].detail, /not tied to lovable\.dev .*no count printed/);
    // The same name with most roles in the company's own country is tied, and says how.
    places = ['Stockholm', 'Stockholm', 'Remote', 'Stockholm'];
    const d = co({ query: 'lovable.dev', domain: 'lovable.dev', name: 'Lovable', wikidata: { countries: ['Sweden'] }, hints: { boards: [], feeds: [] } });
    await S.jobBoards(d, 'lovable.dev', 'Lovable');
    assert.equal(d.hiring.total, 4);
    assert.match(d.hiring.how, /most of its roles are in Sweden/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 7 (R8): a GitHub link that is a personal account is dropped and the handle is never printed', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => String(url).includes('api.github.com/orgs/') ? new Response('{"message":"Not Found"}', { status: 404 }) : new Response('no', { status: 404 });
  try {
    const c = co({ domain: 'examplebank.com', hints: { github: 'SomePersonHandle' } });
    await S.githubOrg(c, 'examplebank.com');
    assert.equal(c.github, undefined);
    assert.doesNotMatch(JSON.stringify(c.sources), /SomePersonHandle/);
    assert.match(c.sources[0].detail, /not an organisation account/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 7 (I01 I04 I08 I10): scoring uses facts the lookup already holds', () => {
  const wd = { id: 'Q1', industries: [], industryIds: [], countries: ['United Kingdom'], countryIds: ['Q145'], listed: [], parent: [], subsidiaries: [], employeesDated: false };
  const c = co({ wikidata: wd, facts: [
    { field: 'description', value: 'British IT Company', source: 'Wikidata', url: 'https://www.wikidata.org/wiki/Q1', fetched_at: at },
    { field: 'employees', value: '11,000 (no date in Wikidata; may be out of date)', source: 'Wikidata', url: 'https://www.wikidata.org/wiki/Q1', fetched_at: at },
    { field: 'listing (SEC EDGAR)', value: 'NYSE (ticker XYZ)', source: 'SEC EDGAR', url: 'https://www.sec.gov/', fetched_at: at },
  ] });
  const ind = T.scoreCriterion(c, { criterion: 'Industry', importance: 'critical', values: ['IT services firm'] });
  assert.equal(ind.missing, undefined, 'the Wikidata description "British IT Company" is an IT services fact');
  assert.equal(ind.matched, 'IT services firm');
  const size = T.scoreCriterion(c, { criterion: 'Company size', importance: 'important', values: ['5,000+ employees'] });
  assert.equal(size.missing, undefined, 'an undated count is used when nothing newer exists');
  assert.match(size.shown, /not a current count/);
  assert.equal(size.matched, '5,000+ employees');
  const stage = T.scoreCriterion(c, { criterion: 'Funding stage', importance: 'important', values: ['Public company'] });
  assert.equal(stage.missing, undefined, 'a current listing is the listed stage');
  assert.equal(stage.matched, 'Public company');
  const stage2 = T.scoreCriterion(c, { criterion: 'Funding stage', importance: 'important', values: ['Series B', 'Series C'] });
  assert.match(stage2.missing, /it is listed/);
});

test('round 7 (R10): "hires mostly in Europe" is scored from the share of open roles in Europe', () => {
  const h = (places, total) => co({ facts: [{ field: 'open roles', value: 'roles', source: 'Ashby job board', url: 'https://jobs.ashbyhq.com/x', fetched_at: at }], hiring: { board: 'Ashby', url: '', total, capped: false, teams: [], places, recent30: 0, recentTeams: [], how: '', at } });
  const yes = T.scoreCriterion(h([['London, UK', 5], ['Berlin, Germany', 3], ['Remote (US)', 2]], 10), { criterion: 'Region', importance: 'critical', values: ['hires mostly in Europe'] });
  assert.equal(yes.missing, undefined);
  assert.equal(yes.matched, 'hires mostly in Europe');
  assert.match(yes.shown, /8 of its 10 open roles are in Europe/);
  const no = T.scoreCriterion(h([['Remote', 6], ['Remote (EMEA)', 2], ['New York', 2]], 10), { criterion: 'Hiring footprint', importance: 'critical', values: ['hires mostly in Europe'] });
  assert.equal(no.missing, undefined, 'the criterion fires: a fact is shown even when it does not match');
  assert.equal(no.points, 0);
  assert.match(no.shown, /0 of its 10 open roles/, 'EMEA alone does not establish that a role is in Europe');
  // A headquarters criterion still never uses where it hires.
  const hq = T.scoreCriterion(h([['London, UK', 9]], 10), { criterion: 'Headquartered in', importance: 'critical', values: ['Europe'] });
  assert.ok(hq.missing);
});

test('round 7 (I02): lookalikes search every typed location and drop a candidate whose own description names another country', async () => {
  const realFetch = globalThis.fetch; let sparql = '';
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes('wbsearchentities') && u.includes('credit')) return json({ search: [{ id: 'Q7' }] });
    if (u.includes('wbsearchentities') || u.includes('list=search')) return json({ search: [], query: { search: [] } });
    if (u.includes('query.wikidata.org')) {
      sparql += decodeURIComponent(u) + ' ;; ';
      return json({ results: { bindings: [
        { item: { value: 'http://www.wikidata.org/entity/Q71' }, itemLabel: { value: 'Innovis' }, site: { value: 'https://innovis.example/' }, desc: { value: 'American credit bureau' }, n: { value: '1' } },
        { item: { value: 'http://www.wikidata.org/entity/Q72' }, itemLabel: { value: 'Ukref Agency' }, site: { value: 'https://ukref.example/' }, desc: { value: 'British credit reference agency' }, n: { value: '1' } },
      ] } });
    }
    if (u.startsWith('https://ukref.example/') || u.startsWith('https://innovis.example/')) return new Response('<html><title>Site</title>' + 'x'.repeat(4000) + '</html>');
    return new Response('no', { status: 404 });
  };
  try {
    const r = await T.lookupSection('lookalike_signal_generator', { best_customer_domain: 'examplecredit.com', icp_firmographics: { industries: ['credit bureau'], locations: ['United Kingdom', 'Germany'] }, count: 5 });
    assert.match(sparql, /wd:Q145/);
    assert.match(sparql, /wd:Q183/, 'the second typed location is searched too');
    assert.match(r.text, /Ukref Agency: \[ukref\.example\]/);
    assert.doesNotMatch(r.text, /Innovis: \[/);
    assert.match(r.text, /Near matches left out: 1 that share the industry but do not fit \(Innovis: its Wikidata description reads "American credit bureau"/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 7 (C0): a site that answers 200 with a block page is not confirmed live', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response('<html><body><h1>Sorry</h1><p>This website is not available in your country.</p></body></html>');
  try {
    const r = await S.liveSite('https://blocked.example/');
    assert.equal(r.ok, false);
    assert.equal(r.unconfirmed, true);
    assert.match(r.why, /block page/);
  } finally { globalThis.fetch = realFetch; }
});

test('round 7 (S17 I08 Chainguard): advice stays consistent with the facts', () => {
  assert.equal(L.triggerOf('Chainguard self-serve plan is here'), 'product launch', 'a plan launch is a launch');
  assert.equal(L.triggerOf('Introducing our new Team plan'), 'product launch');
  assert.equal(L.triggerOf('Our 2026 state of containers report'), 'news', 'a report is still not a launch');
  const src = require('node:fs').readFileSync(new URL('../dist/lookup-tools.js', import.meta.url), 'utf8');
  assert.match(src, /the team that usually buys/, 'S17: the first step names the buying team after a mismatch note');
  assert.match(src, /What a late filing notice means/, 'I08: the ranking explains a late filing notice');
  assert.match(src, /Form 12b-25/);
});

test('round 7 (R8): a name Wikidata settles must still fit the seller context', () => {
  assert.equal(L.contextFits('Mercury. American financial technology company. Banking for startups, business checking and treasury', 'contract review AI for law firms'), false);
  assert.equal(L.contextFits('Contract review software for law firms and legal teams', 'contract review AI for law firms'), true);
  const src = require('node:fs').readFileSync(new URL('../dist/lookup.js', import.meta.url), 'utf8');
  assert.match(src, /selfContext/);
});

test('round 7 (fix 7): prose pipes lose their escape, table rows keep it, an empty input label is dropped', () => {
  const t = ['Its homepage says "Postman \\| API platform"', '| a \\| b | c |', '**company**:', '```', 'x \\| y', '```', '**Hiring:** 3 roles'].join('\n');
  const out = T.tidyProse(t).split('\n');
  assert.equal(out[0], 'Its homepage says "Postman / API platform"');
  assert.equal(out[1], '| a \\| b | c |');
  assert.ok(!out.includes('**company**:'));
  assert.ok(out.includes('x \\| y'), 'code blocks are left as they are');
  assert.ok(out.includes('**Hiring:** 3 roles'));
});

test('round 7 on the draft (R8): body words alone do not fit; the homepage headline must name the context', () => {
  const body = 'Pay contractors worldwide. Our team will review your application. Venture firms trust us.';
  assert.equal(L.contextFits(body, 'contract review AI for law firms'), true, 'loose body words pass without a headline');
  assert.equal(L.contextFits(body, 'contract review AI for law firms', 'Mercury: banking for ambitious companies'), false);
  assert.equal(L.contextFits('Contract review for law firms. ' + body, 'contract review AI for law firms', 'AI contract review for law firms'), true);
});

test('round 7 on the draft (I08): where it hires is MISSING with no job board, never read from the SEC address', () => {
  const c = co({ secCountry: 'United Kingdom', facts: [{ field: 'SEC registrant', value: 'Endava plc (CIK 1656081)', source: 'SEC EDGAR', url: 'https://www.sec.gov/', fetched_at: at }] });
  const cell = T.scoreCriterion(c, { criterion: 'Region', importance: 'critical', values: ['hires mostly in Europe'] });
  assert.match(cell.missing, /where it hires is unknown \(a registered or SEC address is not where it hires\)/);
  const reg = T.scoreCriterion(c, { criterion: 'Region', importance: 'critical', values: ['Europe'] });
  assert.equal(reg.missing, undefined, 'a plain region criterion still uses the SEC address');
});

test('round 7 on the draft: a candidate website is shown as a bare host with no escape', () => {
  assert.equal(T.hostOnly('http://www.mercuryrecords.com/'), 'mercuryrecords.com');
  assert.equal(T.hostOnly('https://Example.co.uk/path?x=1'), 'example.co.uk');
  assert.equal(T.hostOnly('javascript:alert(1)'), '');
});

test('round 7: one candidate is never called "several companies"', () => {
  const src = require('node:fs').readFileSync(new URL('../dist/lookup.js', import.meta.url), 'utf8');
  assert.match(src, /1 company answers/);
});
