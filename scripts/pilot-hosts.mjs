export const prefix = '/tools/icp-intelligence';
export const slugs = ['icp-deep-dive','icp-scoring-model','buyer-group-analyzer','tam-sam-som-calculator','lookalike-signal-generator','account-prioritization','icp-gap-analysis','icp-evolution-tracker','icp-interview-synthesizer'];
export const pages = [['/',''], ...slugs.map(s=>['/tools/'+s+'/',s+'/']), ['/docs/','docs/']];
export const production = {old:'https://icp-intelligence.gtmhelix.com',main:'https://gtmhelix.com',origin:'https://icp-intelligence-mcp.netlify.app',hub:'https://tools.gtmhelix.com'};
export function hosts(mode='production', origin){
 if(mode==='production') return production;
 if(mode!=='draft') throw Error('Unknown pilot render');
 return {old:'https://subfolder-pilot--icp-intelligence-mcp.netlify.app',main:'https://subfolder-pilot--gtmhelix-main.netlify.app',origin:origin||'https://subfolder-pilot-origin--icp-intelligence-mcp.netlify.app',hub:'https://subfolder-pilot--gtmhelix-tools.netlify.app'};
}
export function movedPath(path){return pages.find(([old])=>path===old||path===old.replace(/\/$/,''))?.[1] ?? (path==='/index.html'?'':null);}
export function mapUrl(value,h,{relative=false,staticFiles=false}={}){
 if(typeof value!=='string'||!value)return value;
 const local=value.startsWith('/')&&!value.startsWith('//');
 const absolute=value===production.old||value.startsWith(production.old+'/');
 if(!local&&!absolute)return value;
 let u;try{u=new URL(value,production.old);}catch{return value;}
 const moved=movedPath(u.pathname);
 if(moved!==null)return (local&&relative?'':h.main)+prefix+'/'+moved+u.search+u.hash;
 if(staticFiles&&/^\/(?:assets|assistant|og)(?:\/|$)|^\/(?:favicon\.(?:ico|svg)|apple-touch-icon\.png|og\.png)$/.test(u.pathname))return (local&&relative?'':h.main)+prefix+u.pathname+u.search+u.hash;
 if(local&&relative)return production.old+u.pathname+u.search+u.hash;
 return value;
}
