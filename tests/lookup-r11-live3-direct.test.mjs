import test from 'node:test';
import assert from 'node:assert/strict';
import { L, co, json, network, day, fact } from './r10-fixtures.mjs';
const claim=value=>({mainsnak:{datavalue:{value}}});
// Invented businesses; these dictionary names deliberately overlap.
const records=[
 {id:'Q993301',cik:993301,lei:'TROWELFIXTURE00000001',name:'Trowel Ltd',domain:'trowel-fixture.com',country:'GB',q:'Q145',sec:'X0',ticker:'TRWL'},
 {id:'Q993302',cik:993302,lei:'TROWELFIXTURE00000002',name:'Trowel Inc.',country:'GB',q:'Q145',sec:'X0',ticker:'TRWZ'},
 {id:'Q993303',cik:993303,lei:'BOBBINFIXTURE00000001',name:'Bobbin Ltd',domain:'bobbin-fixture.com',country:'GB',q:'Q145',sec:'X0',ticker:'BBNF'},
 {id:'Q993304',cik:993304,lei:'BOBBINFIXTURE00000002',name:'Bobbin Inc.',country:'GB',q:'Q145',sec:'X0',ticker:'BBNZ'},
 {id:'Q993305',cik:993305,lei:'CLOVERFIXTURE00000001',name:'Clover Ltd',country:'GB',q:'Q145',sec:'X0',ticker:'CLVF'},
 {id:'Q993306',cik:993306,lei:'CLOVERFIXTURE00000002',name:'Clover Inc.',country:'US',q:'Q30',sec:'CA',ticker:'CLVZ'},
];
const base=s=>s.split(' ')[0];
const sub=r=>({name:r.name,website:r.domain?'https://'+r.domain:undefined,addresses:{business:{stateOrCountry:r.sec}},exchanges:['Fixture Exchange'],tickers:[r.ticker],filings:{recent:{form:['10-K'],filingDate:[day]}}});
const lei=r=>({attributes:{lei:r.lei,entity:{legalName:{name:r.name},category:'GENERAL',status:'ACTIVE',legalAddress:{country:r.country},website:r.domain?'https://'+r.domain:undefined}}});
const entity=r=>({id:r.id,labels:{en:{value:r.name}},claims:{P31:[claim({id:'Q783794'})],P17:[claim({id:r.q})],...(r.domain?{P856:[claim('https://'+r.domain)]}:{}),P5531:[claim(String(r.cik))],P1278:[claim(r.lei)]}});
async function fixture(work,intercept=()=>undefined){return network(async(url,opts)=>{
 const intercepted=await intercept(url,opts);if(intercepted)return intercepted;
 const u=new URL(url),action=u.searchParams.get('action');
 if(url.includes('company_tickers.json')){await new Promise(r=>setTimeout(r,40));return json(Object.fromEntries(records.map((r,i)=>[i,{cik_str:r.cik,title:r.name,ticker:r.ticker}])));}
 if(u.hostname==='data.sec.gov'){const r=records.find(r=>url.endsWith(String(r.cik).padStart(10,'0')+'.json'));return r?json(sub(r)):json({},404);}
 if(u.hostname==='api.gleif.org'){
   if(u.searchParams.has('filter[fulltext]'))return json({data:records.filter(r=>base(r.name)===base(u.searchParams.get('filter[fulltext]'))).map(lei)});
   const r=records.find(r=>u.pathname.endsWith('/'+r.lei));return r?json({data:lei(r)}):json({},404);
 }
 if(action==='wbsearchentities')return json({search:records.filter(r=>base(r.name)===base(u.searchParams.get('search'))).map(r=>({id:r.id}))});
 if(action==='wbgetentities')return json({entities:u.searchParams.get('props')==='labels'?{Q145:{labels:{en:{value:'United Kingdom'}}},Q30:{labels:{en:{value:'United States'}}},Q783794:{labels:{en:{value:'company'}}}}:Object.fromEntries(records.filter(r=>u.searchParams.get('ids').split('|').includes(r.id)).map(r=>[r.id,entity(r)]))});
 return json({},404);
},work);}
const company=(i=0,extra={})=>co({name:base(records[i].name),domain:records[i].domain||'clover-fixture.com',...extra});

test('R11 live 3: CIK arriving during the ticker fetch wins over an ambiguous name',()=>fixture(async()=>{
 const c=company(4);const pending=L.edgar(c,c.name);c.wikidata={id:'Q993305',cik:'993305',countries:[]};
 await pending;assert.equal(c.ties.cik,'993305');assert.ok(c.sources.some(s=>s.status==='found'&&/CIK on its Wikidata/.test(s.detail)));
}));
for(const source of ['wikidata','edgar','gleif']){
 test(`R11 live 3: ${source} keeps direct websites for two UK dot-com companies with shared names`,()=>fixture(async()=>{
   for(const i of [0,2]){
     const c=company(i,{regCountry:'United Kingdom',identityHits:[{source:'Other register',name:base(records[i].name),count:3}]});
     if(source==='wikidata')await L.wikidata(c,c.name,c.domain);else await L[source](c,c.name);
     L.reconcileIdentity(c);
     assert.equal(source==='wikidata'?c.ties.wikidata:source==='edgar'?c.ties.cik:c.ties.lei,source==='wikidata'?records[i].id:source==='edgar'?String(records[i].cik):records[i].lei);
     assert.ok(c.sources.some(s=>s.status==='found'));assert.ok(!c.sources.some(s=>s.detail==='several records share this name; none tied'));
   }
 }));
 test(`R11 live 3: ${source} accepts the exact legal name on the company's own site`,()=>fixture(async()=>{
   const c=company(4,{homeText:'copyright clover ltd all rights reserved'});
   if(source==='wikidata')await L.wikidata(c,c.name,c.domain);else await L[source](c,c.name);
   assert.equal(source==='wikidata'?c.ties.wikidata:source==='edgar'?c.ties.cik:c.ties.lei,source==='wikidata'?records[4].id:source==='edgar'?String(records[4].cik):records[4].lei);
 }));
 test(`R11 live 3: ${source} still rejects name-only ambiguity and conflicting country domains`,()=>fixture(async()=>{
   const ambiguous=company(4);if(source==='wikidata')await L.wikidata(ambiguous,ambiguous.name,ambiguous.domain);else await L[source](ambiguous,ambiguous.name);
   assert.ok(ambiguous.sources.some(s=>s.status==='not found'&&s.detail==='several records share this name; none tied'));
   const bad=company(0,{domain:'trowel-fixture.de'});if(source==='wikidata')await L.wikidata(bad,bad.name,bad.domain);else await L[source](bad,bad.name);
   assert.equal(source==='wikidata'?bad.ties.wikidata:source==='edgar'?bad.ties.cik:bad.ties.lei,undefined);
 }));
}
test('R11 live 3: CIK, ticker and LEI on a tied entity override duplicate name hits',()=>fixture(async()=>{
 for(const id of [{cik:'993305'},{usTicker:'CLVF'},{lei:records[4].lei}]){
   const c=company(4,{wikidata:{id:'Q993305',countries:[],...id},identityHits:[{source:'Wikidata',name:'Clover',count:2}]});
   if(id.lei)await L.gleif(c,c.name);else await L.edgar(c,c.name);
   L.reconcileIdentity(c);assert.equal(id.lei?c.ties.lei:c.ties.cik,id.lei||'993305');
 }
}));
test('R11 live 3: GLEIF rechecks a newly tied LEI after its name request',()=>{
 const c=company(4);
 return fixture(async()=>{await L.gleif(c,c.name);assert.equal(c.ties.lei,records[4].lei);},async url=>{
   if(url.includes('filter[fulltext]')){c.wikidata={id:'Q993305',lei:records[4].lei,countries:[]};return json({data:[]});}
 });
});
test('R11 live 3: later direct websites detach records from rejected provisional name ties',()=>{
 const c=company(0,{wikidata:{id:'Q993301',cik:'993301',countries:[],industryIds:[],industries:[]},ties:{wikidata:'Q993301',cik:'993301',how:[]},facts:[fact('industry','fixture industry',{source:'Wikidata'}),fact('listed','Fixture Exchange',{source:'SEC EDGAR'})],identityMatches:[{source:'Wikidata',name:'Trowel',countries:[],websites:[],exactOnly:true},{source:'SEC EDGAR',name:'Trowel Ltd',countries:['GB'],websites:['https://trowel-fixture.com'],dependsOn:'Wikidata'}],identityHits:[{source:'GLEIF',name:'Trowel',count:2}]});
 L.reconcileIdentity(c);assert.equal(c.wikidata,undefined);assert.equal(c.ties.cik,'993301');assert.ok(c.facts.some(f=>f.source==='SEC EDGAR'));
});

test('R11 live 3: a tied identifier wins over another same-country name candidate in Wikidata',()=>fixture(async()=>{
 const c=company(4,{regCountry:'United Kingdom',ties:{lei:records[4].lei,how:[]},identityHits:[{source:'GLEIF',name:'Clover',count:2}]});
 await L.wikidata(c,c.name,c.domain);L.reconcileIdentity(c);assert.equal(c.ties.wikidata,'Q993305');
}));
test('R11 live 3: concurrent complete lookup retains websites and linked register identifiers',()=>fixture(async()=>{
 const c=await L.companyLookup('Trowel','trowel-fixture.com',{site:false,signals:false});
 assert.equal(c.ties.wikidata,'Q993301');assert.equal(c.ties.cik,'993301');assert.equal(c.ties.lei,records[0].lei);
 for(const source of ['Wikidata','GLEIF','SEC EDGAR'])assert.equal(c.sources.filter(s=>s.source===source&&s.status==='found').length,1);
}));
