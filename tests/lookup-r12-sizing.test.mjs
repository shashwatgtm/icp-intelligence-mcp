import test from 'node:test';
import assert from 'node:assert/strict';
import {require,T,L} from './r10-fixtures.mjs';
const M=require('../dist/market-sizing.js');
const input={industry:'IT services',country_or_region:'United Kingdom',average_contract_value:1000};
async function network(fetch,work){const old=globalThis.fetch,dns=globalThis.__HELIX_DNS__;M.clearSizingCache();globalThis.__HELIX_DNS__=async()=>[{address:'93.184.216.34'}];globalThis.fetch=async(url,opts)=>{assert.equal(new Headers(opts?.headers).get('User-Agent'),'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)');return fetch(String(url),opts);};try{return await work();}finally{globalThis.fetch=old;globalThis.__HELIX_DNS__=dns;}}
test('R12 sizing: Nomis CSV supplies the exact code, band, year and hand-calculated arithmetic',async()=>{
 await network(async url=>{assert.match(url,/industry=146800702/);assert.match(url,/employment_sizeband=5,6/);return new Response('DATE_NAME,GEOGRAPHY,INDUSTRY,EMPLOYMENT_SIZEBAND,MEASURES,OBS_VALUE\n2025,2092957697,146800702,5,20100,120\n2025,2092957697,146800702,6,20100,80\n');},async()=>{const r=await T.lookupSection('tam_sam_som_calculator',{...input,company_size:'50 to 249 employees'});assert.match(r.text,/Official count: 200 firms/);assert.match(r.text,/SIC 2007 62/);assert.match(r.text,/year 2025/);assert.match(r.text,/TAM = 200 firms \(official count\) × \$1,000/);assert.match(r.text,/SAM = \$200,000 × 30% = \$60,000/);assert.match(r.text,/SOM = \$60,000 × 3% = \$1,800/);assert.match(r.text,/30% \(example assumption\)/);});
});
test('R12 sizing: Eurostat JSON-stat selects the latest nonmissing enterprise count',async()=>{
 await network(async url=>{assert.match(url,/geo=FR/);assert.match(url,/nace_r2=J62/);return Response.json({id:['geo','nace_r2','size_emp','indic_sbs','time'],size:[1,1,1,1,3],dimension:{geo:{category:{index:{FR:0}}},nace_r2:{category:{index:{J62:0}}},size_emp:{category:{index:{TOTAL:0}}},indic_sbs:{category:{index:{ENT_NR:0}}},time:{category:{index:{2023:0,2024:1,2025:2}}}},value:{0:111,1:240,2:null}});},async()=>{const r=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'France'});assert.match(r.text,/Official count: 240 firms/);assert.match(r.text,/year 2024/);assert.match(r.text,/NACE Rev. 2 J62/);assert.match(r.text,/TAM = 240 firms/);});
});
test('R12 sizing: SUSB reads national FIRM rows by Range and stops after the requested NAICS block',async()=>{
 let requests=0;
 await network(async(url,opts)=>{requests++;assert.match(url,/census.gov/);assert.equal(new Headers(opts.headers).get('Range'),'bytes=0-262143');return new Response('STATE,NAICS,ENTRSIZE,FIRM,ESTB,EMPL,ENTRSIZEDSCR\n00,5414,01,999,999,999,Total\n00,5415,01,125,250,3000,Total\n00,5415,02,35,35,90,<5\n00,5416,01,800,900,1000,Total\n01,5415,01,888,888,888,Total\n',{status:206,headers:{'content-range':'bytes 0-200/999999'}});},async()=>{const r=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'United States'});assert.match(r.text,/Official count: 125 firms/);assert.match(r.text,/2017 NAICS 5415/);assert.match(r.text,/year 2021/);assert.equal(requests,1);assert.doesNotMatch(r.text,/888 firms|250 firms/);});
});
test('R12 sizing: unsupported region and unmapped industry invent no count; seller zero is preserved',async()=>{
 await network(async()=>{throw Error('no network expected');},async()=>{
  const r=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'India'});assert.match(r.text,/No free official count is read for India/);assert.match(r.text,/TAM, SAM and SOM unavailable/);
  const unmapped=await T.lookupSection('tam_sam_som_calculator',{...input,industry:'interplanetary widgets'});assert.match(unmapped.text,/Industry words map to no supported official code/);assert.doesNotMatch(unmapped.text,/TAM =/);
  const zero=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'India',total_potential_companies:0,icp_percentage:0});assert.match(zero.text,/TAM = 0 firms \(seller's figure\)/);assert.match(zero.text,/0% \(seller's figure\)/);
 });
});
test('R12 sizing: an unavailable exact band is not widened and a server ignoring Range is refused',async()=>{
 await network(async()=>{throw Error('no request for unavailable band');},async()=>{const r=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'France',company_size:'50 to 500 employees'});assert.match(r.text,/exact employee band unavailable/);assert.doesNotMatch(r.text,/TAM =/);});
 await network(async()=>new Response('STATE,NAICS,FIRM\n00,5415,999\n'),async()=>{const r=await T.lookupSection('tam_sam_som_calculator',{...input,country_or_region:'US'});assert.match(r.text,/did not honor.*HTTP Range/);assert.doesNotMatch(r.text,/Official count: 999/);});
});
test('R12 sizing: named accounts are counted once and verified with existing lookup',async()=>{
 const old=L.companyLookup;L.companyLookup=async()=>({facts:[{field:'industry',value:'software'}],ties:{how:['official website']}});
 try{const r=await T.lookupSection('tam_sam_som_calculator',{...input,total_potential_companies:100,named_accounts:['cedar-fixture.test','CEDAR-FIXTURE.TEST','maple-fixture.test']});assert.match(r.text,/2 unique accounts.*2 verified.*2 checked/s);assert.match(r.text,/100 firms \(seller's figure\)/);}finally{L.companyLookup=old;}
});
test('R12 sizing: a twenty-second source returns unavailable within eight seconds',async()=>{
 let timer;
 await network(()=>new Promise(resolve=>{timer=setTimeout(()=>resolve(new Response('late')),20000);}),async()=>{const start=Date.now();try{const r=await T.lookupSection('tam_sam_som_calculator',input);assert.ok(Date.now()-start<8000);assert.match(r.text,/unavailable/i);assert.doesNotMatch(r.text,/TAM =/);}finally{clearTimeout(timer);}});
});
test('R12 sizing: live handler lists seven tools and accepts omitted company count',async()=>{
 const {default:handler}=await import('../netlify/functions/mcp.mjs');
 const off=globalThis.__HELIX_LOOKUP_OFF__;globalThis.__HELIX_LOOKUP_OFF__=false;
 const rpc=async(method,params)=>(await handler(new Request('https://fixture.test/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}))).json();
 try{await network(async()=>{throw Error('unsupported country must not call a source');},async()=>{
  const listed=await rpc('tools/list',{});assert.equal(listed.result.tools.length,7);
  const sizing=listed.result.tools.find(t=>t.name==='tam_sam_som_calculator');assert.deepEqual(sizing.inputSchema.required,['average_contract_value']);
  for(const name of ['industry','country_or_region','company_size','named_accounts'])assert.ok(sizing.inputSchema.properties[name]);
  const r=await rpc('tools/call',{name:'tam_sam_som_calculator',arguments:{...input,country_or_region:'India'}});assert.ok(!r.result.isError);assert.match(r.result.content[0].text,/No free official count is read for India/);
  const unknown=await rpc('tools/call',{name:'tam_sam_som_calculator',arguments:{average_contract_value:1000,country_or_region:'India',industry:'unmapped fixture industry'}});assert.match(unknown.result.content[0].text,/No free official count is read for India/);assert.match(unknown.result.content[0].text,/No company count has been invented/);
 });}finally{globalThis.__HELIX_LOOKUP_OFF__=off;}
});
