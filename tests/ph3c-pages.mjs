import {examples} from './ph3-local.mjs';
export async function pageExamples(root){
 return (await examples(root)).map(e=>{
  const args={...e.args};
  for(const [k,v] of Object.entries(args))if(k.includes('.')){
   const [parent,child]=k.split('.');args[parent]??={};
   args[parent][child]=parent.endsWith('_metrics')?Number(v):String(v).split(/\r?\n/).filter(Boolean);delete args[k];
  }
  return {...e,args};
 });
}
export const changedTools=new Set(['icp_scoring_model','buyer_group_analyzer','tam_sam_som_calculator','lookalike_signal_generator','icp_gap_analysis','icp_evolution_tracker']);
// Expected-only transformation. Actual results always come from call().
export const sellerHeading=out=>out.replace(/^### Sector notes: (.*)$/gm,'### Notes for selling a $1 product');
export const sellerHeadingResult=result=>({...result,content:result.content.map(c=>c.type==='text'?{...c,text:sellerHeading(c.text)}:c)});
