import test from 'node:test';
import assert from 'node:assert/strict';
import { require, L, S, co, fact, day, json, network } from './r10-fixtures.mjs';
const C=require('../dist/country-evidence.js');
test('R11 live 02: country codes, capitals, main cities and national regions resolve without substring guesses',()=>{
  for(const [place,country] of [['Dubai','United Arab Emirates'],['Kuala Lumpur','Malaysia'],['Abu Dhabi','United Arab Emirates'],['Riyadh','Saudi Arabia'],['Greater Helsinki','Finland'],['IN','India'],['AE','United Arab Emirates'],['Maharashtra','India'],['Bucuresti','Romania'],['Nicosia','Cyprus'],['São Paulo','Brazil'],['Taipei','Taiwan']])assert.equal(S.placeCountry(place),country);
  assert.equal(S.placeCountry('Remote in Europe'),undefined);
  assert.equal(S.placeCountry('Parisian district'),undefined);
  assert.ok(C.COUNTRIES.every(c=>c.cities.length>0));
  assert.equal(C.postingLocation('London',{country:'CA'}),'London, Canada');
  assert.equal(S.placeCountry(C.postingLocation('London',{country:'CA'})),'Canada');
});
for(const board of ['Lever','Greenhouse','Ashby','Workable'])test(`R11 live 02: ${board} extracts posting country/location and ties via any account record`,async()=>{
  await network(async url=>{
    if(!url.includes('marblequay'))return json({},404);
    if(board==='Lever'&&url.includes('api.lever.co'))return json([{text:'Platform Engineer',organizationName:'Marble Quay',categories:{location:'Remote',country:'AE'},createdAt:Date.now()}]);
    if(board==='Greenhouse'&&url.includes('greenhouse')&&url.endsWith('/departments'))return json({departments:[{name:'Engineering',jobs:[{id:1,company_name:'Marble Quay',title:'Platform Engineer',location:{name:'Dubai'},first_published:day}]}]});
    if(board==='Ashby'&&url.includes('api.ashbyhq.com'))return json({organizationName:'Marble Quay',jobs:[{title:'Platform Engineer',location:'Remote',address:{postalAddress:{addressLocality:'Abu Dhabi',addressCountry:'AE'}},publishedAt:day}]});
    if(board==='Workable'&&url.includes('workable'))return json({name:'Marble Quay',jobs:[{title:'Platform Engineer',country:'AE',published_on:day}]});
    return json({},404);
  },async()=>{
    const source=board==='Lever'?{secCountry:'United Arab Emirates'}:board==='Greenhouse'?{facts:[fact('headquarters','Dubai',{source:'Wikidata'})]}:board==='Ashby'?{facts:[fact('country (headquarters)','AE',{source:'GLEIF'})]}:{wikidata:{countries:['United Arab Emirates']}};
    const c=co({name:'Marble Quay',domain:'marble-quay-fixture.com',...source});await S.jobBoards(c,c.domain,c.name);assert.equal(c.hiring?.board,board);assert.match(c.hiring.how,/posting country agrees with United Arab Emirates/);
  });
});
test('R11 live 02: P159 place country is exposed even without P17 on the company',async()=>{
  const cl=value=>({mainsnak:{datavalue:{value}}});
  await network(async url=>{const u=new URL(url);if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q991201'}]});if(u.searchParams.get('props')==='labels')return json({entities:{Q991202:{labels:{en:{value:'Marble District'}}},Q878:{labels:{en:{value:'United Arab Emirates'}}}}});if(u.searchParams.get('ids')==='Q991202')return json({entities:{Q991202:{claims:{P17:[cl({id:'Q878'})]}}}});if(u.searchParams.get('action')==='wbgetentities')return json({entities:{Q991201:{id:'Q991201',labels:{en:{value:'Marble Quay Ltd'}},claims:{P31:[cl({id:'Q783794'})],P159:[cl({id:'Q991202'})]}}}});return json({},404);},async()=>{const c=co({name:'Marble Quay',domain:'marble-quay-fixture.com'});await L.wikidata(c,c.name,c.domain);assert.deepEqual(c.wikidata.countries,['United Arab Emirates']);assert.deepEqual(L.identityCountryNames(c),['United Arab Emirates']);});
});
test('R11 live 02: a city-only board is retried after GLEIF country arrives in the same call',async()=>{
  await network(async url=>{const u=new URL(url);if(u.hostname==='api.gleif.org'&&u.searchParams.has('filter[fulltext]')){await new Promise(r=>setTimeout(r,25));return json({data:[{attributes:{lei:'MARBLEQUAY00000000001',entity:{legalName:{name:'Marble Quay Ltd'},status:'ACTIVE',legalAddress:{country:'AE'}}}}]});}if(url.includes('api.lever.co')&&url.includes('marblequay'))return json([{text:'Platform Engineer',organizationName:'Marble Quay',categories:{location:'Dubai'},createdAt:Date.now()}]);return json({},404);},async()=>{const c=await L.companyLookup('Marble Quay','marble-quay-late-fixture.com',{wikidata:false,edgar:false,site:false,budgetMs:1500});assert.equal(c.hiring?.board,'Lever');assert.equal(c.sources.filter(s=>s.source==='Job boards').length,1);});
});
