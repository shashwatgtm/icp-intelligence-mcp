import test from 'node:test';
import assert from 'node:assert/strict';
import {T,L,S,co,fact,page,day} from './r10-fixtures.mjs';
const event=(text,extra={})=>fact('news',text,{event_date:day,...extra});
const account=(text,extra={})=>co({name:'Cedar Systems',query:'Cedar Systems',domain:'cedar-fixture.test',news:[event(text)],...extra});
test('R12 events: release and webinar names containing funding words never score',()=>{
 for(const name of ['Pre-Round','Series X','Seed Vault','Funding Friday']){
  for(const text of [`Introducing "${name}" — our latest release`,`Cedar Systems launched "${name}"`,`Meet ${name} v2.0`]){
   const t=T.triggersOf(account(text));assert.equal(t[0].points,0,text);assert.equal(t[0].kind,'company post');
  }
 }
 for(const declaration of ['Our product is Series X','OUR PRODUCT IS Series X','Product named Series X','Announcing Series X']){
  const c=account('Cedar Systems raised Series X',{pages:[page('home','Products',declaration)]});assert.equal(T.triggersOf(c)[0].points,0,declaration);
 }
 assert.equal(T.triggersOf(account('Cedar Systems launched its Funding Friday webinar'))[0].points,0);
 assert.equal(T.triggersOf(account('Cedar Systems raised Seed Vault',{pages:[page('home','Products','Our product is Seed Vault')]}))[0].points,0);
});
test('R12 events: dated completed funding requires the account and same-sentence evidence',()=>{
 for(const text of ['Cedar Systems raised $12M in a Series A led by Example Ventures','Cedar Systems has raised $12M','Cedar Systems has raised $1.5M','Cedar Systems closed a Series B round','Cedar Systems secured funding from Example Ventures'])assert.deepEqual(T.triggersOf(account(text)).map(t=>[t.kind,t.points]),[['funding',20]],text);
 for(const text of ['Cedar Systems raises $12M','Cedar Systems plans to raise $12M','Cedar Systems raised awareness of funding','Cedar Systems raised awareness. A customer raised $12M.','Cedar Systems has not raised $12M'])assert.equal(T.triggersOf(account(text))[0].points,0,text);
 const undated=account('Cedar Systems raised $12M');delete undated.news[0].event_date;assert.equal(T.triggersOf(undated)[0].points,0);
});
test('R12 events: a partner funding or customer acquisition on the account blog is not the account event',()=>{
 for(const text of ['Our partner Maple Systems raised $12M in a Series A led by Example Ventures','Cedar Systems congratulates Maple Systems, which raised $12M','Cedar Systems customer story: Maple Systems acquired Cobalt Systems','Cedar Systems helped Maple Systems after it acquired Cobalt Systems'])assert.equal(T.triggersOf(account(text))[0].points,0,text);
 assert.equal(T.triggersOf(account('Maple Systems acquired Cedar Systems'))[0].points,15);
 assert.equal(T.triggersOf(account('Cedar Systems was acquired by Maple Systems'))[0].points,15);
});
test('R12 events: recorded legal names and aliases are accepted; account substrings are not',()=>{
 const c=account('Cedar Works raised $12M',{aliases:['Cedar Works']});assert.equal(T.triggersOf(c)[0].points,20);
 c.news=[event('Cedar Systems Group raised $12M')];assert.equal(T.triggersOf(c)[0].points,0);
 c.news=[event('Cedar Legal Limited acquired Maple Systems')];c.wikidata={legalName:'Cedar Legal Limited'};assert.equal(T.triggersOf(c)[0].points,15);
});
test('R12 events: dated leadership, office opening and actual launch use completed actions',()=>{
 for(const [text,kind,points] of [['Cedar Systems appointed a new chief operating officer','leadership change',10],['Cedar Systems opened an office in Oslo','expansion',10],['Cedar Systems launched its cloud service','product launch',5]])assert.deepEqual(T.triggersOf(account(text)).map(t=>[t.kind,t.points]),[[kind,points]]);
 assert.equal(T.triggersOf(account('Cedar Systems appoints a new chief operating officer'))[0].points,0);
});
test('R12 events: funding advice quotes the amount or round and zero-point posts offer no engagement reason',async()=>{
 const old=L.companyLookup;let c=account('Cedar Systems raised $12M in a Series A');L.companyLookup=async()=>c;
 try{
  const args={product_category:'finance software',accounts:[{name:'Cedar Systems',domain:'cedar-fixture.test'}]};
  const yes=await T.lookupSection('account_prioritization',args);assert.match(yes.text,/funding event states "\$12M"/);assert.doesNotMatch(yes.text,/the new money/);
  c=account('Introducing "Series X"');const no=await T.lookupSection('account_prioritization',args);assert.doesNotMatch(no.text,/funding event states|\+20 funding/);
 }finally{L.companyLookup=old;}
});
test('R12 events: funding-stage observation also rejects partner and product language',()=>{
 const c=account('');
 S.observeFunding(c,`Cedar Systems announced "Series A" on ${day}`,'https://cedar-fixture.test/release','Company page',day);assert.equal(c.funding,undefined);
 S.observeFunding(c,`Maple Systems raised $12M in a Series A on ${day}`,'https://cedar-fixture.test/partner','Company page',day);assert.equal(c.funding,undefined);
 S.observeFunding(c,`Cedar Systems raised $12M in a Series A on ${day}`,'https://cedar-fixture.test/round','Company page',day);assert.equal(c.funding.stage,'Series A');
});
test('R12 events: a contemporaneous tied funding filing can support the funding sentence',()=>{
 const c=account('Cedar Systems secured funding');
 c.facts.push(fact('funding filing',`SEC Form D filed ${day}: notice of securities offering`,{source:'SEC EDGAR',event_date:day}));
 assert.equal(T.triggersOf(c)[0].points,20);
 c.facts[0].event_date='2020-01-01';assert.equal(T.triggersOf(c)[0].points,0);
 assert.equal(L.namesPerson('led by Example Ventures'),false);
 assert.equal(L.namesPerson('CEO Placeholder Person raised funding'),true);
});
