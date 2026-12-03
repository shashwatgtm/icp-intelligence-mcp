import assert from 'node:assert/strict';
import {sellerHeadingResult,changedTools} from './ph3c-pages.mjs';
import {check,call,text,rpc,root,base,examples} from './ph3-local.mjs';
const common={product_category:'spend management software',company:'a spend management software company in India',business_model:'saas'};
const rows=[
 ['C1','Mid-size manufacturers with 300 to 3,000 employees and large field sales teams; the finance controller buys and the pain is a slow month-end close. Also IT services firms with heavy travel spend, and distributors with many branches.','Manufacturing; IT services; Distribution'],
 ['C2','Hospitals and clinics with 200 to 800 beds. We do not sell to manufacturers.','Healthcare'],
 ['C3','Companies with 50 to 200 employees whose finance team still closes the books in spreadsheets.','not named in your text'],
 ['C4','Freight forwarders and third party logistics providers running 20 to 100 trucks.','Logistics','logistics software'],
 ['C5','Companies with distributed teams of 100 to 500 engineers.','not named in your text'],
 ['C6','Medical supply distributors in the US with 50 to 500 employees.','Medical supply'],
 ['C7','UK construction firms and specialist contractors with 100 to 1,000 staff.','Construction'],
 ['C8','Insurers and insurance brokers in Singapore, Malaysia and Indonesia.','Insurance'],
 ['C9','Mid-size banks and NBFCs in India; also two SaaS companies.','Banking and lending; Software'],
 ['C10','Teams use it every day and it services their field reps.','not named in your text'],
];
for(const [id,customer_descriptions,expected,product_category] of rows)check(id,async()=>{
 const out=text(await call('icp_deep_dive',{...common,customer_descriptions,...(product_category?{product_category}:{})}));
 assert.ok(out.includes('### Likely Customer Sectors\n**'+expected+'**'+(expected==='not named in your text'?'':' (named in your text)')));
 if(expected==='not named in your text')assert.ok(out.includes('- Add the industries your best customers are in, for example manufacturing or retail.'));
 assert.ok(!out.includes('### Likely Sector\n'));
 if(id==='C1'){
  assert.ok(out.includes('*Sector: read from your inputs as fintech, spend and expense'));
  assert.ok(out.includes('Chief Financial Officer, Finance Controller'));
  assert.ok(out.includes('### What you sell\n**fintech, spend and expense** (read from your product category)'));
  assert.ok(out.includes('- Buyer roles this purchase usually involves:'));
  assert.ok(out.includes('### Notes for selling a fintech, spend and expense product'));
  assert.doesNotMatch(out,/Likely Customer Sectors\s*\n\*\*fintech/);
 }
});
check('C11',async()=>{const args={...common,customers:[{name:'a made-up manufacturer',industry:'Manufacturing',size:'300 to 1000 employees'},{name:'a made-up retailer',industry:'Retail',size:'100 to 300 employees'}]};assert.deepEqual(await call('icp_deep_dive',args),await call('icp_deep_dive',args,base));});
check('C12',async()=>{
 const tools=(await rpc(root,'tools/list')).result.tools;
 for(const tool of tools.filter(t=>t.name!=='icp_deep_dive')){
  const literal=tool.description.match(/```json\s*([\s\S]*?)```/);
  // These published descriptions contain no JSON examples; use their own page example.
  const args=literal?JSON.parse(literal[1]):(await examples()).find(x=>x.name===tool.name)?.args;
  assert.ok(args,'MISSING example for '+tool.name);
  const before=await call(tool.name,args,base),after=await call(tool.name,args);
  const fixed=['account_prioritization','buyer_group_analyzer','icp_evolution_tracker','icp_interview_synthesizer','icp_scoring_model','tam_sam_som_calculator'].includes(tool.name);
  // PH-3b: only the seller-sector label may differ in these six tools.
  const oldLine=text(before).split('\n').find(l=>l.startsWith('*Sector: read from your inputs as'));
  const newLine=oldLine?.replace(/\*Sector: read from your inputs as ([^.\n*]+)\./,'*What you sell: $1 (read from your product category).');
  const expected=JSON.parse(fixed&&oldLine?JSON.stringify(before).replaceAll(JSON.stringify(oldLine).slice(1,-1),JSON.stringify(newLine).slice(1,-1)):JSON.stringify(before));
  // PH-3c: page examples name the seller product; only its notes heading changes.
  assert.deepEqual(after,changedTools.has(tool.name)?sellerHeadingResult(expected):expected,tool.name);
 }
});
check('tools/list bytes',async()=>assert.equal((await rpc(root,'tools/list')).raw,(await rpc(base,'tools/list')).raw));
check('industry rule sweep',async()=>{
 const entries=[['Factories and plants','Manufacturing'],['IT service providers and systems integrators and managed service providers and MSPs','IT services'],['information technology services','IT services'],['Wholesalers and distribution companies','Distribution'],['Medical device distributors and medical supply firms','Medical supply'],['Retail chains and D2C brands and ecommerce brands','Retail'],['Lenders and credit unions','Banking and lending'],['Insurance carriers','Insurance'],['Healthcare providers','Healthcare'],['Pharma firms and pharmaceutical companies','Pharma'],['Logistics providers and freight forwarders and 3PLs and carriers and trucking companies','Logistics'],['Contractors','Construction'],['Software companies and SaaS firms','Software'],['Schools and universities and colleges and edtech companies','Education'],['Telecom operators and telcos','Telecom'],['Hotels and restaurants and hospitality groups','Hospitality']];
 for(const [customer_descriptions,label] of entries){const out=text(await call('icp_deep_dive',{...common,customer_descriptions}));assert.ok(out.includes('### Likely Customer Sectors\n**'+label+'** (named in your text)'),customer_descriptions);}
 const out=text(await call('icp_deep_dive',{...common,customer_descriptions:'Retailers, manufacturers, retailers and medical supply distributors. We do not sell to banks.'}));
 assert.ok(out.includes('**Retail; Manufacturing; Medical supply** (named in your text)'));
 const unknown=text(await call('icp_deep_dive',{customer_descriptions:'Retailers with 100 employees'}));
 assert.ok(unknown.includes('### What you sell\n**not clear from your text**\n- Name the industry or what you sell, for sector notes'));
});
