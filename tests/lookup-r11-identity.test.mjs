import test from 'node:test';
import assert from 'node:assert/strict';
import { L, co, json, network } from './r10-fixtures.mjs';
const claim = value => ({mainsnak:{datavalue:{value}}});
const entity = (country='Q145', aliases=false) => ({id:'Q881001',labels:{en:{value:aliases?'Orchid Foundry':'Orchid Loom'}},aliases:{en:aliases?[{value:'Orchid Loom'}]:[]},claims:{P31:[claim({id:'Q4830453'})],P17:[claim({id:country})],P856:[claim('https://orchidloom-fixture.com')],P1449:[claim({text:'Orchid Loom'})]}});
const labels = {Q145:{labels:{en:{value:'United Kingdom'}}},Q183:{labels:{en:{value:'Germany'}}},Q4830453:{labels:{en:{value:'business'}}}};
const company = () => co({name:'Orchid Loom',domain:'orchidloom-fixture.co.uk'});
for (const aliases of [false,true]) test(`R11 identity: Wikidata resolves country domain through ${aliases?'alias':'label'}, prints record domain`,async()=>{
  await network(async url => {
    const u = new URL(url), action=u.searchParams.get('action');
    if(action==='wbsearchentities') return json({search:[{id:'Q881001'}]});
    if(action==='wbgetentities') return json({entities:u.searchParams.get('props')==='labels'?labels:{Q881001:entity('Q145',aliases)}});
    return json({query:{search:[]}});
  },async()=>{const c=company();await L.wikidata(c,c.name,c.domain);assert.equal(c.ties.wikidata,'Q881001');assert.ok(c.facts.some(f=>f.value==='domain on record differs: orchidloom-fixture.com'));L.reconcileSources(c);assert.equal(c.sources.filter(s=>s.source==='Wikidata').length,1);});
});
test('R11 identity: Wikipedia searches titles then accepts same brand ending and country',async()=>{
  let searched=false;
  await network(async url=>{const u=new URL(url);if(u.searchParams.get('action')==='query'){searched=true;return json({query:{search:[{title:'Orchid Loom (company)'}]}});}return json({parse:{wikitext:{'*':u.searchParams.get('page')==='Orchid Loom'?'': '{{Infobox company\n| name = Orchid Loom\n| location_country = United Kingdom\n| industry = Software\n| traded_as = {{Example Exchange|ORLO}}\n| website = {{URL|orchidloom-fixture.com}}\n}}'}}});},async()=>{const c=company();await L.wikipediaListing(c,c.name);assert.equal(searched,true);assert.ok(L.listingFact(c));assert.ok(c.facts.some(f=>f.value==='domain on record differs: orchidloom-fixture.com'));assert.equal(c.sources.filter(s=>s.source==='Wikipedia').length,1);});
});
test('R11 identity: GLEIF fulltext searches and accepts former legal name in the right country',async()=>{
  let term,country;
  await network(async url=>{if(!url.includes('filter[fulltext]'))return json({},404);const u=new URL(url);term=u.searchParams.get('filter[fulltext]');country=u.searchParams.get('filter[entity.legalAddress.country]');return json({data:[{attributes:{lei:'FIXTUREORCHID00000001',entity:{legalName:{name:'Orchid Foundry Ltd'},otherNames:[{name:'Orchid Loom',type:'PREVIOUS_LEGAL_NAME'}],status:'ACTIVE',legalAddress:{country:'GB'},website:'https://orchidloom-fixture.com'}}}]});},async()=>{const c=company();await L.gleif(c,c.name);assert.equal(term,'Orchid Loom');assert.equal(country,'GB');assert.equal(c.ties.lei,'FIXTUREORCHID00000001');assert.ok(c.facts.some(f=>f.value==='domain on record differs: orchidloom-fixture.com'));});
});
test('R11 identity: same names in another country rejected by all three registers',async()=>{
  await network(async url=>{
    const u=new URL(url);
    if(u.hostname.includes('gleif'))return json({data:[{attributes:{lei:'WRONGCOUNTRY000000001',entity:{legalName:{name:'Orchid Loom'},status:'ACTIVE',legalAddress:{country:'DE'},website:'https://orchidloom-fixture.com'}}}]});
    if(u.hostname.includes('wikipedia'))return u.searchParams.get('action')==='query'?json({query:{search:[]}}):json({parse:{wikitext:{'*':'{{Infobox company\n| name = Orchid Loom\n| location_country = Germany\n| traded_as = {{Example Exchange|ORLO}}\n| website = {{URL|orchidloom-fixture.com}}\n}}'}}});
    if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q881001'}]});
    if(u.searchParams.get('action')==='wbgetentities')return json({entities:u.searchParams.get('props')==='labels'?labels:{Q881001:entity('Q183')}});
    return json({query:{search:[]}});
  },async()=>{const c=company();await L.wikidata(c,c.name,c.domain);await L.wikipediaListing(c,c.name);await L.gleif(c,c.name);assert.equal(c.ties.wikidata,undefined);assert.equal(c.ties.lei,undefined);assert.equal(L.listingFact(c),undefined);});
});
