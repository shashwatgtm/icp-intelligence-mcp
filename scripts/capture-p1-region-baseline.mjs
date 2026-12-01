// Run against the pinned baseline before region code is introduced.
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {seedCases,verticalCases,rpc} from '../tests/p1-regions-cases.mjs';
const baseline=process.argv[2];if(!baseline)throw new Error('Pass an extracted checkout of commit 20cf5eb115aaf030526f24e1ac39469a54ea91c9');
const {default:handler}=await import(pathToFileURL(resolve(baseline,'netlify/functions/mcp.mjs')));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
// The historical TAM reply includes a widget envelope. Its reviewed text is
// the baseline for the text-only reply under the current profile.
const currentEnvelope=(tool,result)=>tool==='tam_sam_som_calculator'?{content:result.content}:result;
const rows=[];
for(const c of seedCases)for(const [vertical,product]of verticalCases){
 const args={...c.args,product_category:product};
 const result=await rpc(handler,'tools/call',{name:c.tool,arguments:args});if(result.isError)throw new Error(c.tool+' refused baseline');
 for(let i=0;i<2;i++){if(hash(result)!==hash(await rpc(handler,'tools/call',{name:c.tool,arguments:args})))throw new Error('Baseline is not repeatable');}
 rows.push({tool:c.tool,vertical,args,sha256:hash(currentEnvelope(c.tool,result))});
}
writeFileSync(new URL('../tests/fixtures/p1-regions-no-region-baseline.json',import.meta.url),JSON.stringify({base_commit:'20cf5eb115aaf030526f24e1ac39469a54ea91c9',profile:'current',tool_list:await rpc(handler,'tools/list'),rows},null,2)+'\n');
console.log('Captured '+rows.length+' baseline outputs, each identical across three runs.');
