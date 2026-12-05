import test from 'node:test';
import assert from 'node:assert/strict';
import {require,T,L,co,fact,page,day,network,json} from './r10-fixtures.mjs';
const C=require('../dist/company-status.js'),G=require('../dist/evidence-gate.js');
const company=extra=>co({name:'Cedar Systems',query:'Cedar Systems',domain:'cedar-status.test',facts:[fact('industry','software')],...extra});
test('R12 status: submissions item codes create independent dated events and zero-point risks',async()=>{
 const c=company({wikidata:{cik:'900777',countries:['United States'],countryIds:['Q30'],industryIds:[],industries:[],parent:[],subsidiaries:[],listed:[],website:'https://cedar-status.test'}});
 await network(async url=>String(url).includes('/submissions/')?json({name:'Cedar Systems',sic:'7372',sicDescription:'Prepackaged Software',addresses:{business:{stateOrCountry:'US'}},tickers:[],exchanges:[],filings:{recent:{form:['8-K','8-K','8-K'],filingDate:[day,day,day],items:['5.02','4.02','2.01,3.01,4.01,1.01'],accessionNumber:['0000900777-26-000001','0000900777-26-000002','0000900777-26-000003'],primaryDocument:['chief.htm','accounting.htm','other.htm']}}}):json({},404),()=>L.edgar(c,'Cedar Systems'));
 const events=T.triggersOf(c);assert.equal(events.find(x=>x.kind==='leadership change').points,10);assert.equal(events.find(x=>x.kind==='acquisition').points,15);assert.equal(events.find(x=>x.kind==='material agreement').points,10);
 assert.equal(events.filter(x=>/risk flag/.test(x.kind)).length,2);assert.ok(events.slice(0,2).every(x=>/risk flag/.test(x.kind)&&x.points===0));assert.ok(events.every(x=>x.date===day));assert.equal(events.find(x=>x.kind==='auditor change').points,0);
 G.withSellerScope({product_category:'regulatory compliance software'},()=>assert.ok(T.triggersOf(c).filter(x=>/risk flag/.test(x.kind)).every(x=>x.points===0)));
 const old=L.companyLookup;L.companyLookup=async()=>c;try{const r=await T.lookupSection('account_prioritization',{accounts:[{domain:c.domain}],product_category:'compliance software'});assert.ok(r.text.indexOf('Risk flag')<r.text.indexOf('Accounts ranked'));assert.match(r.text,/Item 4\.02.*accounting problem/);}finally{L.companyLookup=old;}
});
test('R12 status: Form 15 and 25 are dated deregistration facts, never trigger points',()=>{
 const c=company({news:['15','15-12B','25','25-NSE'].map(form=>({...L.filingTrigger({form,date:day,items:''}),event_date:day,source:'SEC EDGAR',url:`https://www.sec.gov/fixture/${form}`,fetched_at:day}))});
 assert.ok(c.news.every(n=>n.field==='deregistration'&&n.value.includes(day)));assert.ok(T.triggersOf(c).every(n=>n.points===0));
});
test('R12 status: GLEIF entity and registration status prevent scoring before any fit is applied',async()=>{
 for(const [entity,registration] of [['INACTIVE','ISSUED'],['ACTIVE','LAPSED'],['ACTIVE','RETIRED'],['ACTIVE','MERGED'],['ACTIVE','ANNULLED']]){
  const c=company({wikidata:{lei:'R12FICTIONAL000000001',countries:['United States'],countryIds:['Q30']}});
  await network(async url=>String(url).endsWith('/R12FICTIONAL000000001')?json({data:{attributes:{lei:'R12FICTIONAL000000001',entity:{legalName:{name:'Cedar Systems'},status:entity,legalAddress:{country:'US'},website:'https://cedar-status.test'},registration:{status:registration,lastUpdateDate:`${day}T00:00:00Z`}}}}):json({},404),()=>L.gleif(c,'Cedar Systems'));
  assert.equal(C.companyStatus(c).status,entity==='INACTIVE'?entity:registration);
  const cell=T.scoreCriterion(c,{criterion:'Industry',values:['software']});assert.equal(cell.points,0);assert.match(cell.missing,/not scored: company status/);
  const old=L.companyLookup;L.companyLookup=async()=>c;
  try{const r=await T.lookupSection('account_prioritization',{accounts:[{domain:c.domain,fit_score:100}]});assert.match(r.text,/not scored: company status/);assert.match(r.text,/Do not pursue/);assert.match(r.text,/GLEIF/);assert.doesNotMatch(r.text,/Start with|\*\*100\*\*/);}finally{L.companyLookup=old;}
 }
});
test('R12 status: inactive GLEIF records remain readable through exact-name and country lookup',async()=>{
 const c=company({facts:[fact('country','United States',{source:'Wikidata'})]});
 await network(async url=>String(url).includes('filter[fulltext]')?json({data:[{attributes:{lei:'R12FICTIONAL000000002',entity:{legalName:{name:'Cedar Systems'},status:'INACTIVE',legalAddress:{country:'US'},website:'https://cedar-status.test'},registration:{status:'RETIRED'}}}]}):json({},404),()=>L.gleif(c,'Cedar Systems'));
 assert.equal(C.companyStatus(c).status,'INACTIVE');
});
test('R12 status: a real homepage parser preserves winding-down evidence before scoring',async()=>{
 const c=company();
 await network(async url=>String(url)==='https://cedar-status.test/'?new Response('<html><title>Cedar Systems</title><meta name="description" content="We are winding down our services."><body>Cedar Systems</body></html>'):json({},404),()=>L.website(c.domain,[],c,0));
 assert.equal(C.companyStatus(c).status,'winding down');
 const old=L.companyLookup;L.companyLookup=async()=>c;try{const r=await T.lookupSection('icp_scoring_model',{test_accounts:[c.domain],scoring_criteria:[{criterion:'Industry',values:['software']}]});assert.match(r.text,/not scored: company status winding down/);assert.doesNotMatch(r.text,/Score:|tier A/);assert.match(r.text,/observed \d{4}-\d{2}-\d{2}/);}finally{L.companyLookup=old;}
});
test('R12 status: Wikidata dissolution and replacement are read as status facts',async()=>{
 for(const property of ['P576','P1366']){
  const domain=`cedar-${property.toLowerCase()}.test`,c=company({domain,query:domain});
  const entity={id:'Q999901',labels:{en:{value:'Cedar Systems'}},claims:{P31:[{mainsnak:{datavalue:{value:{id:'Q783794'}}}}],P856:[{mainsnak:{datavalue:{value:`https://${domain}`}}}],[property]:[{mainsnak:{datavalue:{value:property==='P576'?{time:'+2026-01-01T00:00:00Z'}:{id:'Q999902'}}}}]}};
  await network(async url=>String(url).includes('query.wikidata.org')?json({results:{bindings:[{item:{value:'http://www.wikidata.org/entity/Q999901'}}]}}):String(url).includes('wbsearchentities')?json({search:[]}):json({entities:{Q999901:entity,Q783794:{labels:{en:{value:'company'}}},Q999902:{labels:{en:{value:'Maple Corporation'}},claims:{P31:[{mainsnak:{datavalue:{value:{id:'Q783794'}}}}]}}}}),()=>L.wikidata(c,'Cedar Systems',domain));
  assert.equal(C.companyStatus(c).status,property==='P576'?'dissolved':'replaced');assert.equal(T.scoreCriterion(c,{criterion:'Industry',values:['software']}).points,0);
 }
});
test('R12 status: active companies and customer closure stories retain ordinary behavior',()=>{
 const c=company({facts:[fact('industry','software'),fact('company status','GLEIF entity ACTIVE',{source:'GLEIF'})],pages:[page('home','Cedar Systems','Software for companies. We help customers in liquidation.')],news:[fact('news','Cedar Systems raised $12M',{event_date:day})]});
 assert.equal(C.companyStatus(c),undefined);assert.equal(T.scoreCriterion(c,{criterion:'Industry',values:['software']}).points,15);assert.equal(T.triggersOf(c)[0].points,20);
});
test('R12 status: full handler suppresses the legacy buying plan for a closed account',async()=>{
 const {default:handler}=await import('../netlify/functions/mcp.mjs');const off=globalThis.__HELIX_LOOKUP_OFF__;globalThis.__HELIX_LOOKUP_OFF__=false;
 try{await network(async url=>String(url)==='https://cedar-status-fixture.com/'?new Response('<html><title>Cedar Systems</title><meta name="description" content="We are winding down our services."><body>Cedar Systems</body></html>'):json({},404),async()=>{
  const response=await handler(new Request('https://fixture.test/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'buyer_group_analyzer',arguments:{target_company:'Cedar Systems',target_domain:'cedar-status-fixture.com',product_category:'sales software'}}})}));
  const r=await response.json();assert.ok(!r.result.isError);const text=r.result.content.map(x=>x.text||'').join('\n');assert.match(text,/not scored: company status winding down/);assert.doesNotMatch(text,/### Champion|### Economic Buyer|### End User/);
 });}finally{globalThis.__HELIX_LOOKUP_OFF__=off;}
});
