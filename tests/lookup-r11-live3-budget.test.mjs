import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, json, network, require } from './r10-fixtures.mjs';
const B=require('../dist/lookup-budget.js');
const C=require('../dist/country-evidence.js');

test('R11 live 3: twenty-second sources return unavailable inside eight seconds and abort all requests', async()=>{
  const timers=new Set(), signals=[], calls=[];
  try { await network((url,opts)=>new Promise((resolve,reject)=>{
    assert.equal(new Headers(opts.headers).get('User-Agent'),'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');
    assert.ok(opts.signal); signals.push(opts.signal); calls.push(url);
    const timer=setTimeout(()=>{timers.delete(timer);resolve(json({}));},20000); timers.add(timer);
    const abort=()=>{clearTimeout(timer);timers.delete(timer);reject(new DOMException('aborted','AbortError'));};
    if(opts.signal.aborted)abort();else opts.signal.addEventListener('abort',abort,{once:true});
  }),async()=>{
    const start=performance.now();
    const result=await T.lookupSection('buyer_group_analyzer',{target_company:'Dapple Alloy',target_domain:'dapple-alloy-fixture.com',product_category:'workflow software'});
    assert.ok(performance.now()-start<8000,'tool exceeded eight seconds');
    for(const source of ['Wikidata','GLEIF','SEC EDGAR','Job boards']) assert.ok(result.text.includes(source),`${source} status missing`);
    assert.match(result.text,/unavailable/);
    assert.doesNotMatch(result.text,/GLEIF not found|SEC EDGAR not found|Job boards not found/);
    assert.ok(signals.length>5);assert.ok(signals.every(s=>s.aborted));assert.equal(timers.size,0);
    const count=calls.length;await new Promise(r=>setTimeout(r,30));assert.equal(calls.length,count,'requests continued after completion');
  }); } finally {for(const t of timers)clearTimeout(t);}
});

test('R11 live 3: parent completion aborts detached requests; expiry prevents later requests',()=>network((url,opts)=>new Promise((resolve,reject)=>{opts.signal.addEventListener('abort',()=>reject(new DOMException('aborted','AbortError')),{once:true});}),async()=>{
  let request;
  await B.runWithinLookupBudget(300,async()=>{request=L.getText('https://www.sec.gov/detached-fixture');return 'ready';},()=> 'expired');
  assert.equal((await request).ok,false);
  let called=false;await B.runWithinLookupBudget(15,async()=>{await new Promise(r=>setTimeout(r,35));await B.runWithinLookupBudget(50,async()=>{called=true;},()=>undefined);},()=>undefined);
  await new Promise(r=>setTimeout(r,45));assert.equal(called,false);
}));

test('R11 live 3: optional ownership is explicitly skipped with less than one second remaining',()=>network(async url=>{
  assert.ok(!url.includes('relationships'),'optional relationship request was made');
  return json({data:[{attributes:{lei:'DAPPLEDALLOY000000001',entity:{legalName:{name:'Dapple Alloy Ltd'},category:'GENERAL',status:'ACTIVE',legalAddress:{country:'GB'}}}}]});
},async()=>{
  const c=co({name:'Dapple Alloy',domain:'dapple-alloy-fixture.co.uk'});
  await B.runWithinLookupBudget(800,()=>L.gleif(c,c.name),()=>undefined);
  assert.ok(c.sources.some(s=>s.status==='skipped'&&/parent relationships.*less than one second/.test(s.detail)));
  assert.ok(c.sources.some(s=>s.status==='found'));
}));

test('R11 live 3: thousands of unknown posting locations do not block deadline timers',()=>{
  const start=performance.now();
  for(let i=0;i<2000;i++){assert.equal(C.countryName(`Invented District ${i}`),undefined);assert.deepEqual(C.locationCountries(`Invented District ${i}`),[]);}
  assert.ok(performance.now()-start<1000,'location normalization blocked the event loop');
});
