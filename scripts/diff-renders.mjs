import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {renderPilot} from './render-pilot.mjs';
import {production,hosts} from './pilot-hosts.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mainRoot=process.env.PILOT_MAIN_ROOT||path.resolve(root,'../gtmhelix-main');
const hubRoot=process.env.PILOT_HUB_ROOT||path.resolve(root,'../gtmhelix-tools-hub');
const moveDate=process.env.PILOT_MOVE_DATE||'2026-11-21';
const origin=process.env.PILOT_ORIGIN;
async function snapshot(){const out=new Map();for(const [label,dir] of [['icp',root+'/public'],['main',mainRoot+'/public'],['hub',hubRoot+'/public']]){async function walk(d){for(const e of await fs.readdir(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())await walk(f);else out.set(label+'/'+path.relative(dir,f).replaceAll('\\','/'),await fs.readFile(f));}}await walk(dir);}out.set('api-allowlist',await fs.readFile(root+'/netlify/lib/pilot-hosts.mjs'));return out;}
await renderPilot({mode:'production',moveDate,mainRoot,hubRoot});const prod=await snapshot();
await renderPilot({mode:'draft',moveDate,origin,mainRoot,hubRoot});const draft=await snapshot();
const dh=hosts('draft',origin),pairs=Object.keys(production).map(k=>[dh[k],production[k]]).sort((a,b)=>b[0].length-a[0].length);
const normalize=b=>pairs.reduce((text,[a,z])=>text.replaceAll(a,z),b.toString('utf8'));
const changed=[];assert.deepEqual([...prod.keys()].sort(),[...draft.keys()].sort());
try{for(const [file,b] of prod){const next=draft.get(file);if(b.equals(next))continue;assert.equal(normalize(b),normalize(next),'Non-host render difference: '+file);changed.push(file);}console.log(JSON.stringify({check:'V14',pass:true,filesCompared:prod.size,hostOnlyDifferences:changed.length,changed,moveDate},null,2));}
finally{await renderPilot({mode:'production',moveDate,mainRoot,hubRoot});}
