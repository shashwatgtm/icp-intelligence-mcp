import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {prefix,pages,production,hosts,mapUrl} from './pilot-hosts.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function rewriteHtml(original,h,moveDate){
 const edits=[];
 const edit=(old,next,kind)=>{if(old!==next)edits.push({old,next,kind});return next;};
 let html=original.replace(/<script\b([^>]*type=["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi,(all,attrs,body)=>{
  function visit(v){
   if(Array.isArray(v))return v.filter(x=>!(x&&x['@type']==='WebSite'&&x['@id']===production.old+'/#site')).map(visit);
   if(v&&typeof v==='object'){
    const n=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='dateModified'?moveDate:visit(x)]));
    if(['WebPage','SoftwareApplication'].includes(n['@type']))n.dateModified=moveDate;
    return n;
   }
   if(v===production.old+'/#site')return h.main+'/#site';
   return typeof v==='string'?mapUrl(v,h,{staticFiles:true}):v;
  }
  return edit(all,'<script'+attrs+'>'+JSON.stringify(visit(JSON.parse(body)),null,1)+'</script>','jsonld');
 });
 html=html.replace(/\b(href|src|action|content|data-helix-panel|data-privacy)=("[^"]*"|'[^']*')/gi,(all,key,q)=>{
  const val=q.slice(1,-1);let next;
  if(key.toLowerCase()==='action'&&val.startsWith('/api/'))next=prefix+val;
  else next=mapUrl(val,h,{relative:true,staticFiles:true});
  return edit(all,key+'='+q[0]+next+q[0],'url-attribute');
 });
 // Embedded example answers also print their page address as text.
 // URL strings may change; all surrounding owner wording stays untouched.
 const beforePrintedUrls=html;
 html=edit(beforePrintedUrls,html.replace(/https:\/\/icp-intelligence\.gtmhelix\.com\/[^\s"'<>)]*/g,old=>mapUrl(old,h,{staticFiles:true})),'printed-urls');
 if(!html.includes(prefix+'/assistant/launcher.mjs'))html=html.replace(/<\/body>/i,old=>edit(old,`<script type="module" src="${prefix}/assistant/launcher.mjs"></script>`+old,'asset-reference'));
 return {html,edits};
}
export function reverseRewrites(html,edits){for(const {old,next} of [...edits].reverse()){const i=html.indexOf(next);if(i<0)throw Error('Cannot reverse rewrite');html=html.slice(0,i)+old+html.slice(i+next.length);}return html;}
export function rewriteAssistant(source,name,h){
 if(name==='panel.mjs'){
  source=source.replace('const toolPath = /^\\/tools\\/[^/]+\\/?$/.test(path)', 'const toolPath = /^\\/tools\\/icp-intelligence\\/(?!docs\\/?$)[^/]+\\/?$/.test(path)');
  source=source.replace("const pageURL=",`const siteKey=path.startsWith('${prefix}/')?'icp-intelligence.gtmhelix.com':new URL(origin).hostname;\n const pageURL=`);
  source=source.replaceAll('sites[new URL(origin).hostname]','sites[siteKey]').replace("selectedSite?new URL(origin).hostname:''","selectedSite?siteKey:''").replace('.test(new URL(origin).hostname)','.test(siteKey)');
  source=source.replace("origin==='https://gtmhelix.com'?'#tools'",`origin==='https://gtmhelix.com'&&!path.startsWith('${prefix}/')?'#tools'`);
 }
 // Preserve the page context in draft handoffs as well as the production copy.
 if(name==='handoff.mjs')source=source.replace("u.protocol==='https:'&&/",`u.protocol==='https:'&&((u.origin===${JSON.stringify(h.main)}&&u.pathname.startsWith('${prefix}/'))||/`).replace('.test(u.hostname)){','.test(u.hostname))){');
 return source;
}
export async function buildMirror({mode='production',moveDate,origin,output=path.join(root,'public'+prefix)}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(moveDate||''))throw Error('Set PILOT_MOVE_DATE to the intended release date (drafts use a provisional date)');
 const h=hosts(mode,origin),ledger={mode,moveDate,pages:{}};await fs.mkdir(output,{recursive:true});
 for(const [old,tail] of pages){const source=path.join(root,'public',old,'index.html');const original=await fs.readFile(source,'utf8');const {html,edits}=rewriteHtml(original,h,moveDate);const dest=path.join(output,tail,'index.html');await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,html);ledger.pages[tail]={source:path.relative(root,source).replaceAll('\\','/'),edits};}
 for(const item of ['assets','assistant','og','favicon.svg','favicon.ico','apple-touch-icon.png','og.png']){
  const source=path.join(root,'public',item);if(!await fs.stat(source).catch(()=>false))continue;await fs.cp(source,path.join(output,item),{recursive:true});
 }
 async function rewriteAssets(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())await rewriteAssets(f);else if(/\.(?:css|m?js|json|html)$/.test(e.name)&&!pages.some(([,tail])=>f===path.join(output,tail,'index.html'))){const original=await fs.readFile(f,'utf8');let next=original.replace(/(["'(=])\/(assets|assistant|og)(?=[/"')])/g,'$1'+prefix+'/$2').replace(/(["'(=])\/(favicon\.(?:ico|svg)|apple-touch-icon\.png)(?=[?"')])/g,'$1'+prefix+'/$2');next=next.replace(/(["'])\/(connect|privacy|terms|faq)\/(?=["'])/g, '$1'+h.old+'/$2/');next=next.replace(/https:\/\/icp-intelligence\.gtmhelix\.com\/[^\s"'<>)]*/g,u=>mapUrl(u,h,{staticFiles:true}));next=rewriteAssistant(next,e.name,h);if(next!==original)await fs.writeFile(f,next);}}}
 await rewriteAssets(output);await fs.mkdir(path.join(root,'.pilot'),{recursive:true});await fs.writeFile(path.join(root,'.pilot/mirror-ledger.json'),JSON.stringify(ledger,null,2));
 console.log(`Mirror: ${pages.length} pages; ${mode}; move date ${moveDate}`);return ledger;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildMirror({mode:process.env.PILOT_MODE||'production',moveDate:process.env.PILOT_MOVE_DATE||'2026-11-21',origin:process.env.PILOT_ORIGIN});
