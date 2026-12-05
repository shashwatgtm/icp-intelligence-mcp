import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, at, json, network } from './r10-fixtures.mjs';
const claim=value=>({mainsnak:{datavalue:{value}}});
const box=(key,value)=>`{{Infobox company\n| name = Copper Fen\n| website = {{URL|copper-fen-fixture.com}}\n| ${key} = ${value}\n}}`;
for(const [key,value,parent,status,year] of [
  ['parent','[[Larch Harbor Holdings]] (2022–present)','Larch Harbor Holdings','subsidiary','2022'],
  ['owner','[[Birch Ember Group|Birch Ember Group]] (2023)','Birch Ember Group','subsidiary','2023'],
  ['successor','[[Aster Current Ltd]] (2025)','Aster Current Ltd','merged','2025'],
])test(`R11 live 03: infobox ${key} leads output, with year and no independent stage points`,async()=>{
  await network(async()=>json({parse:{wikitext:{'*':box(key,value)}}}),async()=>{
    const c=co({name:'Copper Fen',domain:'copper-fen-fixture.com',funding:{stage:'Series B',date:'2026-09-05',text:'Round closed on 2026-09-05',source:'Company website',url:'https://copper-fen-fixture.com/round',at}});
    await L.wikipediaListing(c,c.name);assert.equal(c.ownership.parent,parent);assert.equal(c.ownership.status,status);assert.equal(c.ownership.date,year);assert.equal(c.ownership.fact.url,'https://en.wikipedia.org/wiki/Copper_Fen');
    const lookup=L.companyLookup;L.companyLookup=async()=>c;
    try{const out=await T.lookupSection('icp_scoring_model',{test_accounts:[c.domain],scoring_criteria:[{criterion:'Funding stage',values:['Series B']}]});assert.ok(out.text.startsWith(`**Copper Fen: ${status}`));assert.match(out.text,/No independent stage or funding points/);assert.equal(T.scoreCriterion(c,{criterion:'Stage',values:['Series B']}).points,0);}finally{L.companyLookup=lookup;}
  });
});
test('R11 live 03: shareholder percentage lists and historic parents do not become a current parent',async()=>{
  for(const value of ['[[Birch Ember Group]] (30%); [[Larch Harbor Holdings]] (20%)','[[Larch Harbor Holdings]] (2012–2018)','private shareholders'])await network(async()=>json({parse:{wikitext:{'*':box('owner',value)}}}),async()=>{const c=co({name:'Copper Fen',domain:'copper-fen-fixture.com'});await L.wikipediaListing(c,c.name);assert.equal(c.ownership,undefined);});
});
test('R11 live 03: an unmarked owner name requires a company entity; a noncompany is never output',async()=>{
  for(const id of ['Q783794','Q5'])await network(async url=>{const u=new URL(url);if(u.hostname.includes('wikipedia'))return json({parse:{wikitext:{'*':box('parent','[[Copperglyph]] (2024)')}}});if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q991301'}]});return json({entities:{Q991301:{labels:{en:{value:'Copperglyph'}},claims:{P31:[claim({id})]}}}});},async()=>{const c=co({name:'Copper Fen',domain:'copper-fen-fixture.com'});await L.wikipediaListing(c,c.name);assert.equal(c.ownership?.parent,id==='Q783794'?'Copperglyph':undefined);});
});
test('R11 live 03: exact-name Wikidata resolution reads infobox ownership even when entity has a listing and no owner',async()=>{
  let parsed=false;
  await network(async url=>{const u=new URL(url);if(u.hostname.includes('wikipedia')){parsed=true;return json({parse:{wikitext:{'*':box('parent','[[Larch Harbor Holdings]] (2021)')}}});}if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q991302'}]});if(u.searchParams.get('props')==='labels')return json({entities:{Q991303:{labels:{en:{value:'Example Equity Exchange'}}}}});if(u.searchParams.get('action')==='wbgetentities')return json({entities:{Q991302:{id:'Q991302',labels:{en:{value:'Copper Fen Incorporated'}},sitelinks:{enwiki:{title:'Copper Fen'}},claims:{P31:[claim({id:'Q783794'})],P414:[claim({id:'Q991303'})]}}}});return json({},404);},async()=>{const c=co({name:'Copper Fen',domain:'copper-fen-fixture.com'});await L.wikidata(c,c.name,c.domain);assert.equal(c.ties.wikidata,'Q991302');assert.equal(parsed,true);assert.equal(c.ownership.parent,'Larch Harbor Holdings');assert.equal(L.listingFact(c),undefined);});
});
