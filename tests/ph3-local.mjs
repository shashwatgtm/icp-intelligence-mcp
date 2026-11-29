// PH-3 local-only harness. PH3_ROOT selects an untouched build without modifying it.
import {pathToFileURL,fileURLToPath} from 'node:url';
import path from 'node:path';
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {registerHooks} from 'node:module';
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
export const root=path.resolve(process.env.PH3_ROOT||fileURLToPath(new URL('..',import.meta.url)));
export const base=path.resolve(process.env.PH3_BASE||path.join(root,'..',path.basename(root).replace(/-base$/,'')+'-base'));
const roots=[...new Set([root,base])];
registerHooks({resolve(specifier,context,next){
 if(context.parentURL&&specifier.startsWith('.'))for(const r of roots){
  const url=new URL(specifier,context.parentURL),src=pathToFileURL(path.join(r,'src')+path.sep).href;
  if(url.href.startsWith(src)&&url.pathname.endsWith('.ts'))return next(url.href.replace(src,pathToFileURL(path.join(r,'dist')+path.sep).href).replace(/\.ts$/,'.js'),context);
 }
 return next(specifier,context);
}});
const modules=new Map();
async function modulesFor(r){
 if(!modules.has(r))modules.set(r,{...await import(pathToFileURL(path.join(r,'dist/index.js'))),handler:(await import(pathToFileURL(path.join(r,'netlify/functions/mcp.mjs')))).default,Transport:(await import(pathToFileURL(path.join(r,'node_modules/@modelcontextprotocol/sdk/dist/esm/server/webStandardStreamableHttp.js')))).WebStandardStreamableHTTPServerTransport});
 return modules.get(r);
}
export async function rpc(r,method,params={},hosted=false){
 const m=await modulesFor(r),body={jsonrpc:'2.0',id:1,method,params};
 const req=new Request('http://localhost/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify(body)});
 let server,response;
 try{
  if(hosted)response=await m.handler(req);
  else{server=m.createServer();const transport=new m.Transport({sessionIdGenerator:undefined,enableJsonResponse:true});await server.connect(transport);response=await transport.handleRequest(req,{parsedBody:body});}
  const raw=await response.text(),json=JSON.parse(raw);assert.ok(!json.error,raw);return {raw,result:json.result};
 }finally{if(server)await server.close();}
}
export const text=r=>r.content.filter(c=>c.type==='text').map(c=>c.text).join('\n');
const records=[];let active;
export function check(id,fn){test('PH3 '+id,async()=>{active={id,status:'MISSING',runs:[]};records.push(active);try{await fn();active.status='PASS';}catch(e){active.status='FAIL';active.reason=e.message;throw e;}finally{active=undefined;}});}
export async function call(name,args,r=root){
 const direct=await rpc(r,'tools/call',{name,arguments:args});
 const hosted=await rpc(r,'tools/call',{name,arguments:args},true);
 if(active)active.runs.push({root:r,name,args,result:direct.result});
 assert.equal(text(direct.result),text(hosted.result),'built direct and /mcp text parity');
 assert.ok(!direct.result.isError,text(direct.result));return direct.result;
}
export async function examples(r=root){
 const tools=(await rpc(r,'tools/list')).result.tools;
 const rowSpecs=JSON.parse(readFileSync(path.join(r,'netlify/functions/api.mjs'),'utf8').match(/^const ROWS = (.*);$/m)?.[1]||'{}');
 return readdirSync(path.join(r,'public/tools')).flatMap(folder=>{
  const p=path.join(r,'public/tools',folder,'index.html');if(!existsSync(p))return [];
  const m=readFileSync(p,'utf8').match(/<script[^>]*data-example[^>]*>([\s\S]*?)<\/script>/);
  if(!m)return [];
  const args=JSON.parse(m[1]);
  const name=folder.replaceAll('-','_'),props=tools.find(t=>t.name===name)?.inputSchema.properties||{};
  // Mirror schema-directed decoding of the page's form boxes, including numeric text.
  for(const [k,v] of Object.entries(args))if(typeof v==='string'){
   if(!v.trim()){delete args[k];continue;}
   const p=props[k];
   if(p?.type==='number'||p?.type==='integer')args[k]=Number(v.replaceAll(',','').trim());
   else if(p?.type==='array'){
    const spec=rowSpecs[k];
    args[k]=v.trim().startsWith('[')?JSON.parse(v):v.split(/\r?\n/).filter(s=>s.trim()).map(line=>{
     if(!spec)return line.trim();
     const parts=line.split(spec.sep).map(s=>s.trim()),obj={};
     assert.ok(parts.length>=spec.min&&(!spec.max||parts.length<=spec.max),spec.need);
     for(const [i,[field,type]] of spec.cols.entries())if(parts[i])obj[field]=type==='n'?Number(parts[i]):type==='l'?parts[i].split(spec.item).map(s=>s.trim()).filter(Boolean):type==='e'?parts[i].toLowerCase().replace(/\s+/g,'_'):parts[i];
     if(spec.rest&&parts.slice(spec.cols.length).some(Boolean))obj[spec.rest]=parts.slice(spec.cols.length).filter(Boolean);
     return obj;
    });
   }
   else if(p?.type==='object')args[k]=JSON.parse(v);
   else if(p?.type==='boolean')args[k]=['true','on','yes','1'].includes(v.trim().toLowerCase());
  }
  return [{name,args}];
 });
}
after(()=>{if(process.env.PH3_EVIDENCE)writeFileSync(process.env.PH3_EVIDENCE,JSON.stringify(records,null,2)+'\n');});
