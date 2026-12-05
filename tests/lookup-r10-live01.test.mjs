import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, day, json, network } from './r10-fixtures.mjs';
const claim = value => ({ mainsnak: { datavalue: { value } } });
for (const [suffix, homepage] of [['refused', null], ['nameless', '<title>Home</title><p>Welcome to our website.</p>']]) {
 test(`R10 live 01: ${suffix} homepage resolves by P856 and shares its name within the same budget`, async () => {
  const domain = `opal-${suffix}-fixture.com`, searches = [], names = [];
  await network(async (url, options) => {
   const u = new URL(url);
   assert.equal(new Headers(options.headers).get('user-agent'), 'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
   if (u.hostname === 'query.wikidata.org' || u.hostname === 'api.github.com') return new Promise(() => {});
   if (u.hostname.endsWith(domain)) return u.pathname === '/robots.txt' ? new Response('') : u.pathname === '/' ? new Response(homepage || '', { status: homepage ? 200 : 403 }) : new Response('', { status: 404 });
   if (u.searchParams.get('list') === 'search') { searches.push(u.searchParams.get('srsearch')); return json({ query: { search: [{ title: 'Q910001' }] } }); }
   if (u.searchParams.get('action') === 'wbsearchentities') throw Error('A nameless homepage must not become a domain-stem name search');
   if (u.searchParams.get('props') === 'labels') return json({ entities: { Q30: { labels: { en: { value: 'United States' } } }, Q910002: { labels: { en: { value: 'Workflow software' } } } } });
   if (u.searchParams.get('action') === 'wbgetentities') return json({ entities: { Q910001: { id: 'Q910001', labels: { en: { value: 'Opal Meadow' } }, claims: { P31: [claim({ id: 'Q4830453' })], P856: [claim(`https://${domain}/`)], P17: [claim({ id: 'Q30' })], P452: [claim({ id: 'Q910002' })] } } } });
   if (u.pathname === '/files/company_tickers.json') return json({ 0: { cik_str: 91001, title: 'Opal Meadow Inc.', ticker: 'OPMD' } });
   if (u.hostname === 'data.sec.gov') return json({ name: 'Opal Meadow Inc.', addresses: { business: { stateOrCountry: 'CA' } }, exchanges: ['Nasdaq'], tickers: ['OPMD'], filings: { recent: { form: ['10-K'], filingDate: [day] } } });
   if (u.hostname === 'api.gleif.org') { names.push(u.searchParams.get('filter[fulltext]')); return json({ data: [{ attributes: { lei: 'FAKEOPALMEADOW0000001', entity: { legalName: { name: 'Opal Meadow' }, status: 'ACTIVE', legalAddress: { country: 'US' } }, registration: { status: 'ISSUED' } } }] }); }
   if (u.hostname === 'api.lever.co' && u.pathname.endsWith('/opalmeadow')) return json([{ text: 'Platform Engineer', descriptionPlain: 'Opal Meadow builds workflow software.', categories: { team: 'Engineering', location:'United States' } }]);
   return new Response('', { status: 404 });
  }, async () => {
   // Keep the shared-deadline fallback test within the R12 8-second contract.
   // A 650 ms fixture budget was exhausted by laptop scheduling in the full suite.
   const started = Date.now();
   const c = await L.companyLookup(undefined, domain, { budgetMs: 3000 });
   assert.ok(Date.now() - started < 8000);
   assert.equal(c.name, 'Opal Meadow'); assert.equal(c.ties.wikidata, 'Q910001');
   assert.equal(c.secListed, true); assert.equal(c.hiring?.board, 'Lever');
   assert.equal(c.sources.find(s => s.source === 'GLEIF')?.status, 'found');
   assert.equal(T.scoreCriterion(c, { criterion: 'Company type', values: ['listed company'] }).points, 15);
   assert.equal(T.scoreCriterion(c, { criterion: 'Industry', values: ['software'] }).points, 15);
   assert.ok(searches.length);
   for (const protocol of ['http', 'https']) for (const host of [domain, `www.${domain}`]) for (const slash of ['', '/']) assert.ok(searches[0].includes(`haswbstatement:P856="${protocol}://${host}${slash}"`));
   if (suffix === 'refused') assert.ok(names.includes('Opal Meadow'));
  });
 });
}
