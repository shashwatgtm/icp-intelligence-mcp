import assert from 'node:assert/strict';
import {sellerHeading,sellerHeadingResult,changedTools} from './ph3c-pages.mjs';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {check,call,text,rpc,root,base,examples} from './ph3-local.mjs';
const fixed=new Set(['account_prioritization','buyer_group_analyzer','icp_evolution_tracker','icp_interview_synthesizer','icp_scoring_model','tam_sam_som_calculator']);
// Decode dotted form fields as the page does, including numbers in metric objects.
const pageExamples=(await examples(base)).map(e=>{
 const args={...e.args};
 for(const [k,v] of Object.entries(args))if(k.includes('.')){
  const [parent,child]=k.split('.');args[parent]??={};
  args[parent][child]=parent.endsWith('_metrics')?Number(v):String(v).split(/\r?\n/).filter(Boolean);delete args[k];
 }
 return {...e,args};
});
const reword=(out,source)=>sellerHeading(out.replace(/\*Sector: read from your inputs as ([^.\n*]+)(\.|$)/g,`*What you sell: $1 (read from your ${source})$2`));
assert.equal(pageExamples.length,9);
for(const e of pageExamples)check('3B C-'+e.name,async()=>{
 const before=text(await call(e.name,e.args,base)),out=text(await call(e.name,e.args));
 if(!fixed.has(e.name)){const expected=await call(e.name,e.args,base);assert.deepEqual(await call(e.name,e.args),changedTools.has(e.name)?sellerHeadingResult(expected):expected);return;}
 assert.ok(out.includes('*What you sell: fintech, spend and expense (read from your product category).'));
 assert.doesNotMatch(out,/\*Sector: read from your inputs as fintech, spend and expense/);
 assert.equal(out,reword(before,'product category'),'only seller-sector label and heading change; all notes and figures identical');
 assert.deepEqual(out.split('\n').filter(l=>/\d/.test(l)),before.split('\n').filter(l=>/\d/.test(l)),'every figure line');
});
check('3B C-TAM company-only branch',async()=>{
 const args={...pageExamples.find(e=>e.name==='tam_sam_som_calculator').args};delete args.product_category;
 const before=text(await call('tam_sam_som_calculator',args,base)),out=text(await call('tam_sam_som_calculator',args));
 assert.ok(out.includes('*What you sell: fintech, spend and expense (read from your company description).*'));
 assert.equal(out,reword(before,'company description'));
});
check('3B C-case label recognizes new wording',async()=>{
 const {readingGuide}=await import(pathToFileURL(path.join(root,'dist/reader-actions.js')));
 const old=readingGuide('tam_sam_som_calculator','*Sector: read from your inputs as fintech, spend and expense.*',{});
 const actual=readingGuide('tam_sam_som_calculator','*What you sell: fintech, spend and expense (read from your company description).*',{});
 assert.match(actual,/fintech, spend and expense case/);assert.equal(actual,old);
});
check('3B C-case label through tool',async()=>{
 const args={...pageExamples.find(e=>e.name==='tam_sam_som_calculator').args};delete args.company;
 const before=text(await call('tam_sam_som_calculator',args,base)),out=text(await call('tam_sam_som_calculator',args));
 assert.match(out,/fintech, spend and expense case/);assert.equal(out,reword(before,'product category'));
});
check('3B C-tools/list exact bytes',async()=>{
 const before=await rpc(base,'tools/list'),after=await rpc(root,'tools/list');assert.equal(after.raw,before.raw);
 assert.equal(Buffer.byteLength(after.raw),28711);assert.equal(after.result.tools.length,9);
 if(process.env.PH3B_LIST_PREFIX){writeFileSync(process.env.PH3B_LIST_PREFIX+'-before.json',before.raw);writeFileSync(process.env.PH3B_LIST_PREFIX+'-after.json',after.raw);}
});
