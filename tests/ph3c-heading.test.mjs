import assert from 'node:assert/strict';
import {check,call,text,rpc,root,base} from './ph3-local.mjs';
import {pageExamples,changedTools,sellerHeading} from './ph3c-pages.mjs';

const pages=await pageExamples(base);
assert.equal(pages.length,9);
const ids={tam_sam_som_calculator:'C-TAM',buyer_group_analyzer:'C-BG',icp_evolution_tracker:'C-EVO',icp_gap_analysis:'C-GAP',lookalike_signal_generator:'C-LAL',icp_scoring_model:'C-ex'};
async function headingOnly(name,args){
 const before=text(await call(name,args,base)),actual=text(await call(name,args));
 const old='### Sector notes: fintech, spend and expense';
 const next='### Notes for selling a fintech, spend and expense product';
 assert.equal(before.split('\n').filter(l=>l===old).length,1,'baseline has one seller heading');
 assert.ok(!actual.includes(old),'old seller heading absent');
 assert.equal(actual.split('\n').filter(l=>l===next).length,1,'exactly one new seller heading');
 assert.equal(actual,sellerHeading(before),'all other bytes, including bullets and figures, unchanged');
 const a=before.split('\n'),b=actual.split('\n');
 assert.equal(b.length,a.length);
 assert.equal(a.filter((line,i)=>line!==b[i]).length,1);
 assert.deepEqual(b.filter(l=>/\d/.test(l)),a.filter(l=>/\d/.test(l)),'all figure lines');
}
for(const e of pages){
 if(changedTools.has(e.name)){
  check('3C '+ids[e.name]+' '+e.name,async()=>{
   if(e.name==='tam_sam_som_calculator'){
    assert.equal(e.args.company,'a spend management software company in India');
    assert.equal(e.args.segment_name,'Indian mid-size companies with an ERP');
    assert.equal(e.args.total_potential_companies,9000);
    assert.equal(e.args.average_contract_value,24000);
   }
   await headingOnly(e.name,e.args);
  });
  check('3C C-none '+e.name,async()=>{
   const args={...e.args};delete args.product_category;delete args.company;
   if(e.name==='buyer_group_analyzer'){
    const params={name:e.name,arguments:args};
    const before=await rpc(base,'tools/call',params),actual=await rpc(root,'tools/call',params);
    assert.equal(actual.raw,before.raw);
    assert.equal(actual.result.isError,true);
    assert.match(text(actual.result),/Missing required input.*product category/);
    assert.equal(text((await rpc(root,'tools/call',params,true)).result),text(actual.result));
    return;
   }
   assert.deepEqual(await call(e.name,args),await call(e.name,args,base));
  });
  if(e.name!=='buyer_group_analyzer')check('3C C-company '+e.name,async()=>{
   const args={...e.args,company:'a spend management software company in India'};delete args.product_category;
   await headingOnly(e.name,args);
  });
 }else check('3C '+(e.name==='icp_deep_dive'?'C-DD':'C-unchanged')+' '+e.name,async()=>{
  assert.deepEqual(await call(e.name,e.args),await call(e.name,e.args,base));
 });
}
// Buyer-function and deal-context fallbacks must retain their original headings.
for(const [name,overrides] of [
 ['buyer_group_analyzer',{typical_champion:'Head of Cybersecurity',known_stakeholders:['Cybersecurity Director']}],
 ['tam_sam_som_calculator',{data_sources:'payment reconciliation software records'}],
 ['lookalike_signal_generator',{buying_triggers:['payment reconciliation software replacement']}],
 ['icp_evolution_tracker',{recent_wins:'Won payment reconciliation software evaluations'}],
])check('3C C-cust fallback '+name,async()=>{
 const args={...pages.find(e=>e.name===name).args,...overrides};delete args.product_category;delete args.company;
 if(name==='buyer_group_analyzer')args.product_category='an unspecified offering';
 const before=await call(name,args,base),actual=await call(name,args);
 assert.match(text(before),/^### Sector notes: /m,'fallback heading exercised');
 assert.deepEqual(actual,before);
});
check('3C C-DD structured customers',async()=>{
 const args={product_category:'spend management software',customers:[{name:'Fable Forge',industry:'Manufacturing',size:'300 employees'}]};
 assert.deepEqual(await call('icp_deep_dive',args),await call('icp_deep_dive',args,base));
});
check('3C C-tools/list',async()=>{
 const before=await rpc(base,'tools/list'),actual=await rpc(root,'tools/list');
 assert.equal(actual.raw,before.raw);assert.equal(Buffer.byteLength(actual.raw),28711);assert.equal(actual.result.tools.length,9);
});
