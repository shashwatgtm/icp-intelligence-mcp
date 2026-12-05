import test from 'node:test';
import assert from 'node:assert/strict';
import { require, L, T, co, fact, day, json, network } from './r10-fixtures.mjs';
const G=require('../dist/evidence-gate.js');
const claim=value=>({mainsnak:{datavalue:{value}}});
// All companies, identifiers and domains below are invented. Cinder is a dictionary word.
const records=[
  {id:'Q992101',cik:992101,lei:'CINDERUS000000000001',name:'Cinder Inc.',country:'US',q:'Q30',sec:'CA',ticker:'CINU'},
  {id:'Q992102',cik:992102,lei:'CINDERGB000000000001',name:'Cinder Ltd',country:'GB',q:'Q145',sec:'X0',ticker:'CING'},
  {id:'Q992103',cik:992103,lei:'VELVETANVIL000000001',name:'Velvet Anvil Incorporated',country:'US',q:'Q30',sec:'CA',ticker:'VANV'},
  {id:'Q992104',cik:992104,lei:'QUARRYGB000000000001',name:'Quarry Ltd',country:'GB',q:'Q145',sec:'X0',ticker:'QRYG',website:'https://quarry-proof-fixture.com'},
  {id:'Q992105',cik:992105,lei:'QUARRYUS000000000001',name:'Quarry Inc.',country:'US',q:'Q30',sec:'CA',ticker:'QRYU',website:'https://quarry-other-fixture.com'},
  {id:'Q992106',cik:992106,lei:'CEDARSPOKE0000000001',name:'Cedar Spoke Ltd',country:'',q:'',sec:'',ticker:'CDSP'},
  {id:'Q992107',cik:992107,lei:'COPPERCINDERUS000001',name:'Copper Cinder Inc.',country:'US',q:'Q30',sec:'CA',ticker:'CCNU'},
  {id:'Q992108',cik:992108,lei:'COPPERCINDERGB000001',name:'Copper Cinder Ltd',country:'GB',q:'Q145',sec:'X0',ticker:'CCNG'},
];
const labels={Q30:'United States',Q145:'United Kingdom',Q183:'Germany',Q783794:'company'};
const norm=s=>s.toLowerCase().replace(/\b(incorporated|inc|ltd)\b\.?/g,'').replace(/\s+/g,' ').trim();
const selected=name=>records.filter(r=>norm(r.name)===norm(name));
const gleif=r=>({attributes:{lei:r.lei,entity:{legalName:{name:r.name},category:'GENERAL',status:'ACTIVE',legalAddress:{country:r.country},website:r.website}}});
const submission=r=>({name:r.name,website:r.website,addresses:{business:{stateOrCountry:r.sec}},tickers:[r.ticker],exchanges:['Example Exchange'],filings:{recent:{form:['10-K'],filingDate:[day]}}});
const entity=r=>({id:r.id,labels:{en:{value:r.name}},claims:{P31:[claim({id:'Q783794'})],...(r.q?{P17:[claim({id:r.q})]}:{}),...(r.website?{P856:[claim(r.website)]}:{})}});
async function fixture(work){return network(async(url,options)=>{
  assert.equal(new Headers(options.headers).get('user-agent'),'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
  const u=new URL(url),action=u.searchParams.get('action');
  if(url.includes('company_tickers.json'))return json(Object.fromEntries([...records,records[2]].map((r,i)=>[i,{cik_str:r.cik,title:r.name,ticker:r.ticker}])));
  if(u.hostname==='data.sec.gov'){const r=records.find(r=>url.endsWith(String(r.cik).padStart(10,'0')+'.json'));return r?json(submission(r)):json({},404);}
  if(u.hostname==='api.gleif.org'){
    if(u.searchParams.has('filter[fulltext]'))return json({data:selected(u.searchParams.get('filter[fulltext]')).map(gleif)});
    const r=records.find(r=>u.pathname.endsWith('/'+r.lei));return r?json({data:gleif(r)}):json({},404);
  }
  if(action==='wbsearchentities')return json({search:selected(u.searchParams.get('search')).map(r=>({id:r.id}))});
  if(action==='wbgetentities')return json({entities:u.searchParams.get('props')==='labels'?Object.fromEntries(Object.entries(labels).map(([id,value])=>[id,{labels:{en:{value}}}])):Object.fromEntries(records.filter(r=>u.searchParams.get('ids').split('|').includes(r.id)).map(r=>[r.id,entity(r)]))});
  return json({},404);
},work);}
const company=(name='Cinder',extra={})=>co({name,query:name,domain:'identity-amendment-fixture.com',...extra});
const run=(source,c)=>source==='wikidata'?L.wikidata(c,c.name,c.domain):L[source](c,c.name);
const tie=(source,c)=>source==='wikidata'?c.ties.wikidata:source==='gleif'?c.ties.lei:c.ties.cik;
const expected=(source,r)=>source==='wikidata'?r.id:source==='gleif'?r.lei:String(r.cik);
for(const source of ['wikidata','gleif','edgar']){
  test(`R11 identity amendment: ${source} refuses a dictionary name shared by two countries without a second tie`,()=>fixture(async()=>{
    const c=company();await run(source,c);assert.equal(tie(source,c),undefined);assert.equal(c.facts.length,0);assert.ok(c.sources.some(s=>s.status==='not found'&&s.detail==='several records share this name; none tied'));
  }));
  test(`R11 identity amendment: ${source} selects only the exact name in the known country`,()=>fixture(async()=>{
    const c=company('Cinder',{regCountry:'United Kingdom'});await run(source,c);assert.equal(tie(source,c),expected(source,records[1]));assert.ok(c.ties.how.some(s=>s.includes('agreeing country')));
  }));
  test(`R11 identity amendment: ${source} accepts one distinctive registrant without borrowing its own country as proof`,()=>fixture(async()=>{
    const c=company('Cedar Spoke');await run(source,c);assert.equal(tie(source,c),expected(source,records[5]));assert.ok(c.ties.how.some(s=>s.startsWith('tied by exact name')));
  }));
  test(`R11 identity amendment: ${source} rejects a country contradicting a co.uk domain`,()=>fixture(async()=>{
    const c=company('Velvet Anvil',{domain:'velvet-anvil-fixture.co.uk'});await run(source,c);assert.equal(tie(source,c),undefined);assert.equal(c.facts.length,0);
  }));
  test(`R11 identity amendment: ${source} accepts a matching recorded website as the second tie`,()=>fixture(async()=>{
    const c=company('Quarry',{domain:'quarry-proof-fixture.com'});await run(source,c);assert.equal(tie(source,c),expected(source,records[3]));
  }));
}
test('R11 identity amendment: seller country or region is checked even with an agreeing broader record',()=>fixture(async()=>{
  for(const input of [{notes:'Target country: United Kingdom'}, {icp_firmographics:{locations:['Europe']}}, {scoring_criteria:[{criterion:'Country',values:['India']}]}])await G.withSellerScope(input,async()=>{
    const c=company('Velvet Anvil');await L.edgar(c,c.name);assert.equal(c.ties.cik,undefined);
  });
  await G.withSellerScope({regions:['Europe']},async()=>{const c=company('Velvet Anvil',{domain:'velvet-anvil-fixture.co.uk',regCountry:'United States'});await L.edgar(c,c.name);assert.equal(c.ties.cik,undefined);});
}));
test('R11 identity amendment: a typed country disambiguates at the tool boundary without a schema addition',()=>fixture(async()=>{
  const out=await T.lookupSection('buyer_group_analyzer',{target_company:'Cinder',target_domain:'identity-amendment-fixture.com',product_category:'workflow software',notes:'Target country: United Kingdom'});
  assert.match(out.text,/United Kingdom|agreeing country/);assert.doesNotMatch(out.text,/Cinder Inc\.|CIK 992101|Q992101/);
}));
test('R11 identity amendment: same-call headquarters and country domain constraints cannot be masked by a broad region',()=>fixture(async()=>{
  for(const field of ['headquarters','country (headquarters)']){
    const c=company('Velvet Anvil',{facts:[fact(field,'London',{source:'GLEIF'})]});await L.edgar(c,c.name);assert.equal(c.ties.cik,undefined);
  }
  for(const ending of ['co.uk','de','in'])assert.equal(L.identityConflict(company('Velvet Anvil',{domain:`velvet-anvil-fixture.${ending}`}), 'SEC EDGAR',['United States'],[]),true);
  await G.withSellerScope({region:'Europe'},()=>assert.equal(L.identityConflict(company('Velvet Anvil',{domain:'velvet-anvil-fixture.co.uk'}),'GLEIF',['Germany'],[]),true));
}));
test('R11 identity amendment: Wikidata checks headquarters country before accepting the entity',async()=>{
  await network(async url=>{const u=new URL(url);if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q992201'}]});if(u.searchParams.get('props')==='labels')return json({entities:{Q992202:{labels:{en:{value:'Cedar District'}}},Q183:{labels:{en:{value:'Germany'}}}}});if(u.searchParams.get('ids')==='Q992202')return json({entities:{Q992202:{claims:{P17:[claim({id:'Q183'})]}}}});if(u.searchParams.get('action')==='wbgetentities')return json({entities:{Q992201:{id:'Q992201',labels:{en:{value:'Cedar Spoke'}},claims:{P31:[claim({id:'Q783794'})],P159:[claim({id:'Q992202'})]}}}});return json({},404);},async()=>{const c=company('Cedar Spoke',{domain:'cedar-spoke-fixture.co.uk'});await L.wikidata(c,c.name,c.domain);assert.equal(c.ties.wikidata,undefined);assert.equal(c.facts.length,0);});
});
test('R11 identity amendment: tied identifiers still reject contradictory countries',()=>fixture(async()=>{
  const sec=company('Velvet Anvil',{domain:'velvet-anvil-fixture.co.uk',wikidata:{cik:'992103',countries:[]}});await L.edgar(sec,sec.name);assert.equal(sec.ties.cik,undefined);
  const lei=company('Velvet Anvil',{domain:'velvet-anvil-fixture.co.uk',wikidata:{lei:records[2].lei,countries:[]}});await L.gleif(lei,lei.name);assert.equal(lei.ties.lei,undefined);
  const ticker=company('Cinder',{wikidata:{usTicker:'CING',countries:[]}});await L.edgar(ticker,ticker.name);assert.equal(ticker.ties.cik,'992102');
  const linked=company('Cinder',{wikidata:{lei:records[1].lei,countries:[]}});await L.gleif(linked,linked.name);assert.equal(linked.ties.lei,records[1].lei);
}));
test('R11 identity amendment: later duplicate hits invalidate an earlier name-only tie and its dependent facts',()=>{
  const c=company('Cedar Spoke',{wikidata:{id:'Q992106',countries:[],industryIds:[],industries:[],lei:'DUPLICATEFIXTURE00001'},ties:{wikidata:'Q992106',lei:'DUPLICATEFIXTURE00001',how:[]},facts:[fact('industry','software',{source:'Wikidata'}),fact('country','United Kingdom',{source:'GLEIF'}),fact('infobox industry','software',{source:'Wikipedia'})],identityMatches:[{source:'Wikidata',countries:[],websites:[],name:'Cedar Spoke',exactOnly:true},{source:'GLEIF',countries:['GB'],websites:[],dependsOn:'Wikidata'}],identityHits:[{source:'SEC EDGAR',name:'Cedar Spoke',count:2}]});
  L.rememberPublicCompany(c);L.reconcileIdentity(c);assert.equal(c.ties.wikidata,undefined);assert.equal(c.ties.lei,undefined);assert.equal(c.facts.length,0);assert.ok(c.sources.every(s=>s.status==='not found'));assert.equal(c.identityUnresolved,true);assert.equal(L.recentPublicCompanies().some(x=>x.domain===c.domain),false);
});
test('R11 identity amendment: an unresolved short name never becomes a guessed-domain company',()=>fixture(async()=>{
  const c=await L.companyLookupOrGuess('Cinder',undefined,{site:false,signals:false,budgetMs:1500});assert.equal(c.domain,undefined);assert.equal(c.assumed,undefined);assert.equal(c.wikidata,undefined);assert.equal(c.facts.length,0);
}));
test('R11 identity amendment: SEC duplicate discovery invalidates a distinctive name provisionally tied in another source',()=>fixture(async()=>{
  const c=company('Copper Cinder',{wikidata:{id:'Q992301',countries:[],industryIds:[],industries:[]},ties:{wikidata:'Q992301',how:['tied by exact name (Copper Cinder)']},facts:[fact('industry','software',{source:'Wikidata'})],identityMatches:[{source:'Wikidata',name:'Copper Cinder',countries:[],websites:[],exactOnly:true}]});
  await L.edgar(c,c.name);assert.equal(c.ties.cik,undefined);assert.equal(c.identityHits.find(r=>r.source==='SEC EDGAR').count,2);
  L.reconcileIdentity(c);assert.equal(c.wikidata,undefined);assert.equal(c.facts.length,0);
}));
test('R11 identity amendment: a provisional country cannot corroborate its own name through another register',()=>fixture(async()=>{
  const c=company('Cinder',{wikidata:{id:'Q992401',countries:['United Kingdom'],industryIds:[],industries:[]},ties:{wikidata:'Q992401',how:[]},identityMatches:[{source:'Wikidata',name:'Cinder',countries:['GB'],websites:[],exactOnly:true}]});
  await L.gleif(c,c.name);assert.equal(c.identityMatches.find(r=>r.source==='GLEIF')?.dependsOn,'Wikidata');
  L.reconcileIdentity(c);assert.equal(c.wikidata,undefined);assert.equal(c.ties.lei,undefined);assert.equal(c.facts.length,0);
}));
