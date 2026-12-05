import test from 'node:test';
import assert from 'node:assert/strict';
import { require, L, T, S, co, fact, page, network, json } from './r10-fixtures.mjs';
const G = require('../dist/evidence-gate.js');
const C = require('../dist/country-evidence.js');
const make = (text, extra={}) => co({name:'Marble Freight', domain:'marble-freight.test', wikidata:{id:'Q991400',industryIds:['Q991401'],industries:['logistics'],instanceIds:['Q783794'],website:'https://marble-freight.test',countryIds:['Q183'],countries:['Germany'],listed:[],parent:[],subsidiaries:[],employeesDated:false},facts:[fact('industry','logistics',{source:'Wikidata',url:'https://www.wikidata.org/wiki/Q991400'})],pages:[page('home','Marble Freight',text)],...extra});

test('R11 live 04: a shared industry class can pass with buyer side explicitly unchecked',()=>{
  const gate=G.peerGate(make('Logistics operator for businesses'),make('Logistics company'));
  assert.equal(gate.verified,true);assert.equal(gate.shared,'buyer side not checked; shared industry class logistics');
  assert.ok(gate.facts.some(f=>f.source==='Wikidata'&&f.field==='industry'));
  const unrelated=make('Logistics company');unrelated.wikidata.industryIds=['Q991499'];
  assert.equal(G.peerGate(make('Logistics company'),unrelated).verified,false);
});
test('R11 live 04: vendor wording and consumer services conflict even with the same industry class',()=>{
  const seed=make('Logistics operator for businesses');
  for(const text of ['Software platform for logistics businesses','Services for logistics companies','Solutions for logistics teams','Logistics for drivers','Logistics for consumers','Logistics for shoppers','Personal logistics for businesses'])assert.equal(G.peerGate(seed,make(text)).verified,false,text);
  const company=make('Logistics company');company.wikidata.instanceIds=['Q43229'];assert.equal(G.peerGate(seed,company).verified,false);
  company.wikidata.instanceIds=['Q783794'];company.wikidata.website=undefined;assert.equal(G.peerGate(seed,company).verified,false);
});
test('R11 live 04: software companies serving the same customer industry are peers',()=>{
  const a=make('Software for dental clinics'),b=make('Software platform for dental clinics');
  for(const c of [a,b]){c.wikidata.industryIds=['Q991402'];c.wikidata.industries=['software'];c.facts=[fact('industry','software',{source:'Wikidata'})];}
  assert.equal(G.peerGate(a,b).verified,true);
});
test('R11 live 04: candidate query requires business ancestry, official site, industry membership and country or headquarters',()=>{
  const q=T.lookQuery(['Q991401'],'Q991400',['Q183','Q142']);
  assert.match(q,/wdt:P31\/wdt:P279\* \?businessClass/);assert.match(q,/wdt:P452\/wdt:P279\* \?ind; wdt:P856 \?s/);
  assert.match(q,/VALUES \?ctry \{ wd:Q183 wd:Q142 \}/);assert.match(q,/wdt:P159\/wdt:P131\*\/wdt:P17/);
  assert.match(q,/AS \?businessIds/);assert.match(q,/AS \?countryIds/);assert.match(q,/AS \?industryIds/);
});
test('R11 live 04: discovery keeps local companies with unknown buyer side and drops association, token, vendor, consumer and foreign candidates',async()=>{
  const lookup=L.companyLookupOrGuess,website=L.website,live=S.liveSite,pool=L.recentPublicCompanies;
  L.companyLookupOrGuess=async()=>make('Logistics operator for businesses');L.website=async()=>'';L.recentPublicCompanies=()=>[];
  const checked=[];S.liveSite=async site=>{checked.push(site);return {ok:true,url:site,why:''};};
  const binding=(label,id,description,country='Q183',business='Q783794',site=true)=>({itemLabel:{value:label},item:{value:`https://www.wikidata.org/entity/${id}`},site:{value:site?`https://${label.toLowerCase()}.test`:''},desc:{value:description},industryIds:{value:'Q991401'},businessIds:{value:business},countryIds:{value:country}});
  const rows=[binding('CedarFreight','Q991403','Logistics company founded by Example Placeholder'),binding('AsterCargo','Q991404','Logistics company headquartered in Germany'),binding('ForeignFreight','Q991405','Logistics company','Q30'),binding('CargoAssociation','Q991406','Logistics association','Q183','Q43229'),binding('CargoToken','Q991407','Logistics token','Q183','Q163740'),binding('VendorCloud','Q991408','Software platform for logistics companies'),binding('ConsumerRides','Q991409','Logistics for drivers'),binding('NoWebsite','Q991410','Logistics company','Q183','Q783794',false)];
  const queries=[];
  try{await network(async url=>{assert.match(url,/query.wikidata.org\/sparql/);const q=new URL(url).searchParams.get('query');queries.push(q);return json({results:{bindings:rows}});},async()=>{
    const out=await T.lookupSection('lookalike_signal_generator',{best_customer_domain:'marble-freight.test',icp_firmographics:{locations:['Germany']},count:6});
    assert.match(out.text,/2 of 8 candidates passed/);assert.match(out.text,/- CedarFreight:.*buyer side not checked; shared industry class logistics/);assert.match(out.text,/- AsterCargo:.*Germany/);
    assert.doesNotMatch(out.text,/- (?:ForeignFreight|CargoAssociation|CargoToken|VendorCloud|ConsumerRides|NoWebsite):/);
    assert.doesNotMatch(out.text,/Example Placeholder/);assert.equal(queries.length,1);assert.match(queries[0],/VALUES \?ctry \{ wd:Q183 \}/);
    assert.equal(checked.some(s=>/foreignfreight|cargoassociation|cargotoken|nowebsite/.test(s)),false);
  });}finally{L.companyLookupOrGuess=lookup;L.website=website;S.liveSite=live;L.recentPublicCompanies=pool;}
});
test('R11 live 04: cached lookalikes cannot bypass company or region requirements',async()=>{
  const E=require('../dist/lookalike-evidence.js'),pool=L.recentPublicCompanies,website=L.website,live=S.liveSite;
  const local=make('Logistics company',{name:'Fir Freight',domain:'fir-freight.test'}),foreign=make('Logistics company',{name:'Elm Freight',domain:'elm-freight.test'}),association=make('Logistics company',{name:'Cargo Society',domain:'cargo-society.test'});
  foreign.wikidata.countryIds=['Q30'];foreign.wikidata.countries=['United States'];association.wikidata.instanceIds=['Q43229'];
  L.recentPublicCompanies=()=>[local,foreign,association];L.website=async()=>'';S.liveSite=async url=>({ok:true,url,why:''});
  try{const out=await E.evidencePeers(make('Logistics operator for businesses'),Date.now()+5000,['Q183'],T.locationQs);assert.deepEqual(out.rows.map(r=>r.company.name),['Fir Freight']);assert.match(out.rows[0].reasons[0],/buyer side not checked/);}finally{L.recentPublicCompanies=pool;L.website=website;S.liveSite=live;}
});
test('R11 live 04: every country in the tools expanded regions has country codes and main city vocabulary',()=>{
  const names=[...new Set(['Europe','EMEA','APAC','North America','Latin America','Southeast Asia'].flatMap(T.locationCountries))];
  for(const name of names){const code=C.countryCode(name);assert.ok(code,`country code for ${name}`);const c=C.COUNTRIES.find(c=>c.code===code);assert.ok(c.cities.length,`cities for ${name}`);assert.ok(C.locationCountries(c.cities[0]).includes(c.name),`capital/main city maps to ${name}`);}
});
