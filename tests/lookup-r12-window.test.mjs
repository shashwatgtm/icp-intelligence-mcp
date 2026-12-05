import test from 'node:test';
import assert from 'node:assert/strict';
import {require,T,L,co,fact,day} from './r10-fixtures.mjs';
const G=require('../dist/evidence-gate.js');
const now=new Date('2026-12-05T12:00:00Z');
test('R12 window: all requested word forms have hand-written boundaries',()=>{
 for(const [text,from,to] of [['past year','2025-12-05','2026-12-05'],['last year','2025-12-05','2026-12-05'],['twelve months','2025-12-05','2026-12-05'],['last quarter','2026-09-05','2026-12-05'],['past six months','2026-06-05','2026-12-05'],['since the start of the year','2026-01-01','2026-12-05'],['year to date','2026-01-01','2026-12-05'],['in H1 2026','2026-01-01','2026-06-30'],['since March 2026','2026-03-01','2026-12-05'],['last 12 months','2025-12-05','2026-12-05']]){
  const scope=G.sellerScope({notes:text},now);assert.equal(scope.from,from,text);assert.equal(scope.to,to,text);assert.equal(scope.origin,"seller's text");assert.equal(scope.explicit,true);
 }
});
test('R12 window: explicit input overrides text, and default is used only without a parsed period',()=>{
 const explicit=G.sellerScope({time_window:'last quarter',notes:'Use last 12 months'},now);assert.equal(explicit.from,'2026-09-05');assert.equal(explicit.origin,'time_window input');
 const defaulted=G.sellerScope({notes:'No period supplied'},now);assert.equal(defaulted.from,'2026-09-06');assert.equal(defaulted.origin,'default 90 days');assert.equal(defaulted.explicit,false);
 const leap=G.sellerScope({time_window:'last year'},new Date('2024-02-29T12:00:00Z'));assert.equal(leap.from,'2023-02-28');
});
test('R12 window: all four tool schemas explicitly ask the model to preserve seller periods',()=>{
 for(const tool of ['account_prioritization','icp_scoring_model','icp_deep_dive','buyer_group_analyzer']){
  assert.equal(T.LOOKUP_INPUTS[tool].time_window.type,'string');assert.match(T.LOOKUP_INPUTS[tool].time_window.description,/whenever the seller states a period/i);
 }
});
test('R12 window: trigger blocks print the chosen window and its origin',async()=>{
 const old=L.companyLookup;L.companyLookup=async()=>co({news:[fact('news','Velvet Orbit raised $12M',{event_date:day})]});
 try{
  const r=await T.lookupSection('account_prioritization',{time_window:'past year',product_category:'sales software',accounts:[{domain:'velvet-orbit.test'}]});assert.match(r.text,/Trigger window: past year.*source: time_window input/);
  const s=await T.lookupSection('icp_scoring_model',{test_accounts:['velvet-orbit.test'],product_description:'Use last quarter',scoring_criteria:[{criterion:'Industry',values:['software']}]});assert.match(s.text,/Trigger window: last quarter.*source: seller's text/);
 }finally{L.companyLookup=old;}
});
