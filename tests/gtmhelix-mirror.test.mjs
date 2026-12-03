import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {parseHTML} from 'linkedom';
import {pages,hosts,prefix,mapUrl} from '../scripts/pilot-hosts.mjs';
import {buildMirror,reverseRewrites} from '../scripts/build-gtmhelix-mirror.mjs';
const root=new URL('../',import.meta.url);
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'icp-mirror-test-'));
const ledger=await buildMirror({mode:'production',moveDate:'2026-11-21',output:temp});
const visible=html=>{const {document}=parseHTML(html);for(const n of document.querySelectorAll('script,style'))n.remove();return document.body.textContent.replace(/https:\/\/icp-intelligence\.gtmhelix\.com\/[^\s"'<>)]*/g,url=>mapUrl(url,hosts(),{staticFiles:true}));};
for(const [,tail] of pages){
 test(`mirror ${tail||'home'}: reverse to exact live bytes and preserve all visible wording`,async()=>{const original=await fs.readFile(new URL(ledger.pages[tail].source,root),'utf8');const html=await fs.readFile(path.join(temp,tail,'index.html'),'utf8');assert.equal(reverseRewrites(html,ledger.pages[tail].edits),original);assert.equal(visible(html),visible(original));});
 test(`mirror ${tail||'home'}: canonical, metadata and prefixed references`,async()=>{const html=await fs.readFile(path.join(temp,tail,'index.html'),'utf8');const {document}=parseHTML(html);const own=hosts().main+prefix+'/'+tail;assert.equal(document.querySelector('link[rel=canonical]').getAttribute('href'),own);assert.equal(document.querySelector('meta[property="og:url"]').getAttribute('content'),own);assert.equal(document.querySelector('meta[name=robots]').getAttribute('content'),'index, follow, max-image-preview:large');for(const n of document.querySelectorAll('[src],[href],[action]'))for(const k of ['src','href','action']){const v=n.getAttribute(k);if(v?.startsWith('/')&&!v.startsWith('//'))assert.ok(v.startsWith(prefix+'/'),`${k}=${v}`);}for(const s of document.querySelectorAll('script[type="application/ld+json"]')){const data=JSON.parse(s.textContent);assert.ok(!JSON.stringify(data).includes('"@type":"WebSite"'));assert.ok(JSON.stringify(data).includes(hosts().main+'/#site'));}});
}
test('mirror CSS root URLs have the prefix',async()=>{async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else if(p.endsWith('.css')){const s=await fs.readFile(p,'utf8');for(const m of s.matchAll(/url\(["']?(\/[^\s)'";]+)/g))assert.ok(m[1].startsWith(prefix+'/'),m[1]);}}}await walk(temp);});
test('mirror assistant distinguishes home and docs from all nine tool forms',async()=>{
 const panel=await fs.readFile(path.join(temp,'assistant/panel.mjs'),'utf8');
 const expression=panel.match(/const toolPath = ([^;]+);/)[1];
 const classify=new Function('path','alphaPage','reportInputs','return '+expression);
 for(const [,tail] of pages)for(const suffix of ['', '/']){const url=(prefix+'/'+tail).replace(/\/$/,'')+suffix;assert.equal(classify(url,false,null),!!tail&&tail!=='docs/',url);}
 assert.equal(classify('/tools/unrelated/',false,null),false);
 assert.equal(classify('/consultation',true,{}),true);
});
test('mirror assistant selects ICP for every mirrored page and all hostname lookups',async()=>{
 const panel=await fs.readFile(path.join(temp,'assistant/panel.mjs'),'utf8');
 const expression=panel.match(/const siteKey=([^;]+);/)[1];const key=new Function('path','origin','return '+expression);
 for(const [,tail] of pages)for(const origin of [hosts().main,hosts('draft').main])assert.equal(key(prefix+'/'+tail,origin),'icp-intelligence.gtmhelix.com');
 assert.equal(key('/about/','https://gtmhelix.com'),'gtmhelix.com');
 assert.ok(!panel.includes('sites[new URL(origin).hostname]'));
 assert.ok(panel.includes("siteSelect.value=selectedSite?siteKey:''"));
});
test('mirror assistant section selector retains connector sections beneath prefix',async()=>{
 const panel=await fs.readFile(path.join(temp,'assistant/panel.mjs'),'utf8');
 const expression=panel.match(/document.querySelectorAll\((origin==='https:\/\/gtmhelix.com'.+?)\)\)observer/)[1];
 const select=new Function('path','origin','return '+expression);
 for(const origin of [hosts().main,hosts('draft').main])assert.equal(select(prefix+'/',origin),'#where,#connectors,#plugins');
 assert.equal(select('/','https://gtmhelix.com'),'#tools');
});
after(async()=>{if(!temp.startsWith(path.join(os.tmpdir(),'icp-mirror-test-')))throw Error('Unsafe cleanup target');await fs.rm(temp,{recursive:true,force:true});});
