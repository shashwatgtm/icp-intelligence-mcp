import test from 'node:test';
import assert from 'node:assert/strict';
import { L, co, fact, day, json, network } from './r10-fixtures.mjs';
const claim = value => ({mainsnak:{datavalue:{value}}});
const entity = extra => ({id:'Q991101',labels:{en:{value:'Juniper Anvil GmbH'}},claims:{P31:[claim({id:'Q783794'})],...extra}});
const sec = extra => ({name:'Juniper Anvil Incorporated',exchanges:['Example Exchange'],tickers:['JAV'],filings:{recent:{form:['10-K'],filingDate:[day]}},...extra});
const company = extra => co({name:'Juniper Anvil',domain:'juniper-anvil-fixture.com',...extra});
async function fixture(wd, submission, gleif, work) {
  const suffix = submission.website ? ' South' : submission.addresses ? ' North' : '';
  wd.labels.en.value = `Juniper Anvil${suffix} GmbH`; submission.name = `Juniper Anvil${suffix} Inc.`;
  await network(async (url, opts)=>{
    assert.equal(new Headers(opts.headers).get('user-agent'),'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
    const u=new URL(url);
    if(u.hostname==='juniper-anvil-fixture.com')return new Response('',{status:403});
    if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q991101'}]});
    if(u.searchParams.get('action')==='wbgetentities')return json({entities:u.searchParams.get('props')==='labels'?{Q183:{labels:{en:{value:'Germany'}}},Q783794:{labels:{en:{value:'company'}}}}:{Q991101:wd}});
    if(url.includes('company_tickers.json'))return json({0:{cik_str:991101,title:'Juniper Anvil Inc.',ticker:'JAV'},1:{cik_str:991102,title:'Juniper Anvil North Inc.',ticker:'JAVN'},2:{cik_str:991103,title:'Juniper Anvil South Inc.',ticker:'JAVS'}});
    if(u.hostname==='data.sec.gov')return json(submission);
    if(u.hostname==='api.gleif.org'&&u.searchParams.has('filter[fulltext]'))return json({data:[{attributes:{lei:'JUNIPERANVIL000000001',entity:{legalName:{name:`Juniper Anvil${suffix} Pvt Ltd`},status:'ACTIVE',category:'GENERAL',...gleif}}}]});
    return json({},404);
  },work);
}
test('R11 live 01: missing country and record website permit exact legal names in all three sources',async()=>{
  await fixture(entity({}),sec({}),{},async()=>{
    for(const source of ['wikidata','edgar','gleif']){const c=company();await L[source](c,c.name,c.domain && source==='wikidata'?c.domain:undefined);assert.ok(c.sources.some(s=>s.status==='found'));assert.ok(c.ties.how.some(s=>s.includes('tied by exact name')));}
  });
});
for(const mismatch of ['country','website'])test(`R11 live 01: explicit ${mismatch} conflict rejects exact names across sources`,async()=>{
  const wd=entity(mismatch==='country'?{P17:[claim({id:'Q183'})]}:{P856:[claim('https://unrelated-anvil-fixture.com')]});
  await fixture(wd,sec(mismatch==='country'?{addresses:{business:{stateOrCountry:'2M'}}}:{website:'https://unrelated-anvil-fixture.com'}),mismatch==='country'?{legalAddress:{country:'DE'}}:{website:'https://unrelated-anvil-fixture.com'},async()=>{
    for(const source of ['wikidata','edgar','gleif']){const c=company({regCountry:'United Kingdom',name:`Juniper Anvil ${mismatch==='country'?'North':'South'}`});await L[source](c,c.name,source==='wikidata'?c.domain:undefined);assert.equal(c.facts.length,0,source);}
  });
});
test('R11 live 01: industry or headquarters does not turn a nonbusiness entity into a company',async()=>{
  await fixture(entity({P31:[claim({id:'Q43229'})],P452:[claim({id:'Q991103'})]}),sec({}),{},async()=>{const c=company();await L.wikidata(c,c.name,c.domain);assert.equal(c.ties.wikidata,undefined);});
});
test('R11 live 01: refusing homepage still permits SEC exact name in the complete lookup',async()=>{
  await fixture(entity({}),sec({}),{},async()=>{const start=Date.now();const c=await L.companyLookup('Juniper Anvil','juniper-anvil-fixture.com',{signals:false,gleif:false,wikidata:false,budgetMs:500});assert.equal(c.secListed,true);assert.match(c.ties.how.join(' '),/tied by exact name/);assert.ok(Date.now()-start<1000);});
});
test('R11 live 01: a later country fact in the same call invalidates an earlier exact-name tie',()=>{
  const c=company({facts:[fact('country','Germany',{source:'GLEIF'}),fact('listing (SEC EDGAR)','Example Exchange',{source:'SEC EDGAR'})],secCountry:'United States',ties:{cik:'991101',how:[]},identityMatches:[{source:'SEC EDGAR',countries:['US'],websites:[]}]});
  L.reconcileIdentity(c);assert.equal(c.ties.cik,undefined);assert.equal(L.listingFact(c),undefined);assert.match(c.sources[0].detail,/contradicts/);
});
