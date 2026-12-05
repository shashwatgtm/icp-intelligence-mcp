import test from 'node:test';
import assert from 'node:assert/strict';
import {require,T,L,co,fact,day} from './r10-fixtures.mjs';
import handler from '../netlify/functions/mcp.mjs';
const B=require('../dist/buyer-roles.js');

test('R12 roles: typed function titles come first and arbitrary names remain excluded',()=>{
 for(const role of ['Head of RevOps','VP Analytics','Director of Customer Experience','Chief Strategy Officer']){
  assert.equal(B.buyerRolesFor('CRM software',role).champion,role);
  assert.equal(B.buyerRoleList('CRM software',role)[0],role);
 }
 assert.equal(B.safeBuyerRole('Head Example Placeholder'),undefined);
 assert.match(B.firstContactFor('unclassified product',undefined),/not established/);
});

test('R12 roles: buyer, prioritization and scoring share the same stated first contact',async()=>{
 const c=co({news:[fact('funding','Velvet Orbit raised $12M in a Series A round',{event_date:day})],facts:[fact('industry','software')]});
 const old=L.companyLookup,guess=L.companyLookupOrGuess;L.companyLookup=async()=>c;L.companyLookupOrGuess=async()=>c;
 try{
  const inputs=[['buyer_group_analyzer',{target_domain:c.domain,product_category:'CRM software',typical_champion:'Head of RevOps'}],['account_prioritization',{accounts:[{domain:c.domain}],product_category:'CRM software. Champion: Head of RevOps'}],['icp_scoring_model',{test_accounts:[c.domain],product_description:'CRM software. Champion: Head of RevOps',scoring_criteria:[{criterion:'Industry',values:['software']}]}]];
  for(const [tool,args] of inputs){const r=await T.lookupSection(tool,args);assert.match(r.text,/First contact: Head of RevOps \(role hypothesis; confirm purchase authority\)/);assert.doesNotMatch(r.text,/new money|Ask no evidence/);}
 }finally{L.companyLookup=old;L.companyLookupOrGuess=guess;}
});

test('R12 roles: full buying-group template keeps the typed champion and shared suggestions',async()=>{
 const response=await handler(new Request('https://fixture.test/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'buyer_group_analyzer',arguments:{product_category:'CRM software',typical_champion:'Head of RevOps'}}})}));
 const body=await response.json(),text=body.result.content.map(c=>c.text||'').join('\n');assert.ok(!body.result.isError);assert.match(text,/Champion candidate you supplied\*\*: Head of RevOps/);assert.match(text,/First contact: Head of RevOps/);assert.match(text,/Revenue budget owner/);
});

test('R12 roles: missing seller function produces a prompt instead of empty role labels',async()=>{
 for(const [name,args] of [['tam_sam_som_calculator',{total_potential_companies:100,average_contract_value:1000,data_sources:'payment reconciliation software records'}],['lookalike_signal_generator',{champion_titles:['CFO'],buying_triggers:['payment reconciliation software replacement']}]]){
  const response=await handler(new Request('https://fixture.test/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})}));
  const body=await response.json(),text=body.result.content.map(c=>c.text||'').join('\n');assert.ok(!body.result.isError,text);if(name==='tam_sam_som_calculator')assert.match(text,/supply the seller buyer function/i);assert.doesNotMatch(text,/Roles[^\n]*:\*?\*?\s*(?:\.|\n)/);
 }
});
