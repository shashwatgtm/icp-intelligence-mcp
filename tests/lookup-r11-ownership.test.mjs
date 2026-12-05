import test from 'node:test';
import assert from 'node:assert/strict';
import { require, L, T, co, fact, page, at, day, json, network } from './r10-fixtures.mjs';
const O = require('../dist/ownership.js');
const claim = value => ({ mainsnak:{datavalue:{value}} });
test('R11 ownership: P127 and acquisition date lead output; stage excluded and parent listing used', async()=>{
  const child={id:'Q882001',labels:{en:{value:'Moss Lantern'}},claims:{P31:[claim({id:'Q4830453'})],P856:[claim('https://moss-lantern-fixture.com')],P127:[{...claim({id:'Q882002'}),qualifiers:{P580:[{datavalue:{value:{time:'+2025-05-20T00:00:00Z'}}}]}}]}};
  await network(async url=>{const u=new URL(url);if(u.searchParams.get('action')==='wbsearchentities')return json({search:[{id:'Q882001'}]});if(u.searchParams.get('props')==='labels')return json({entities:{Q882002:{labels:{en:{value:'Cedar Loom Group'}}},Q882003:{labels:{en:{value:'Example Parent Exchange'}}}}});if(u.searchParams.get('ids')==='Q882002')return json({entities:{Q882002:{claims:{P414:[claim({id:'Q882003'})]}}}});if(u.searchParams.get('action')==='wbgetentities')return json({entities:{Q882001:child}});return json({query:{search:[]}});},async()=>{
    const c=co({name:'Moss Lantern',domain:'moss-lantern-fixture.com',funding:{stage:'Series B',date:'2026-09-05',text:'Raised Series B on 2026-09-05',url:'https://moss-lantern-fixture.com/round',source:'Company website',at}});
    await L.wikidata(c,c.name,c.domain); assert.equal(c.ownership.parent,'Cedar Loom Group');assert.equal(c.ownership.date,'2025-05-20');
    assert.equal(T.scoreCriterion(c,{criterion:'Funding stage',values:['Series B']}).points,0);
    assert.equal(T.scoreCriterion(c,{criterion:'Listing',values:['listed company']}).points,15);
    assert.match(L.listingFact(c).value,/Cedar Loom Group: Example Parent Exchange/);
    const lookup=L.companyLookup; L.companyLookup=async()=>c;
    try {const out=await T.lookupSection('icp_scoring_model',{test_accounts:['moss-lantern-fixture.com'],scoring_criteria:[{criterion:'Funding stage',values:['Series B']}]});assert.match(out.text,/^\*\*Moss Lantern: acquired by Cedar Loom Group; date 2025-05-20/);assert.match(out.text,/Qualify this account as a unit inside Cedar Loom Group/);}finally{L.companyLookup=lookup;}
  });
});
test('R11 ownership: GLEIF ultimate parent is a subsidiary; child listing cannot leak',async()=>{
  await network(async url=>url.endsWith('/ultimate-parent')?json({data:{attributes:{entity:{legalName:{name:'Birch Harbor Group'}}}}}):url.endsWith('/ultimate-parent-relationship')?json({data:{attributes:{relationship:{status:'ACTIVE',periods:[{type:'RELATIONSHIP_PERIOD',startDate:'2024-02-10'}]}}}}):json({},404),async()=>{
    const c=co({facts:[fact('listing (SEC EDGAR)','Child Exchange',{source:'SEC EDGAR'})]});await L.gleifParents(c,'FIXTUREMOSS000000001');assert.equal(c.ownership.status,'subsidiary');assert.equal(c.ownership.parent,'Birch Harbor Group');assert.equal(c.ownership.date,'2024-02-10');assert.equal(L.listingFact(c),undefined);assert.equal(T.scoreCriterion(c,{criterion:'Listing',values:['listed company']}).points,0);
  });
});
test('R11 ownership: homepage footer parent and acquisition statement are read; absence unchanged',async()=>{
  await network(async url=>url.endsWith('/robots.txt')?new Response(''):new Response('<title>Moss Lantern</title><footer>A Cedar Loom Group company</footer>'),async()=>{const c=co({domain:'moss-footer-fixture.com'});await L.website(c.domain,[],c,0);assert.equal(c.ownership.parent,'Cedar Loom Group');assert.equal(c.ownership.status,'subsidiary');});
  const c=co({pages:[page('home','Velvet Orbit','B2B software for businesses')]});assert.equal(O.ownershipNotice(c),'');assert.equal(T.scoreCriterion(c,{criterion:'Product type',values:['software']}).points,15);
});
test('R11 ownership: SEC takeover and delisting evidence triggers review without inventing an acquirer',async()=>{
  await network(async()=>json({name:'Moss Lantern Inc',filings:{recent:{form:['DEFM14A','25-NSE'],filingDate:['2026-10-10','2026-10-11']}}}),async()=>{const c=co({wikidata:{cik:'882001'}});await L.edgar(c,c.name);assert.equal(c.ownership.status,'ownership review required');assert.equal(c.ownership.parent,undefined);assert.match(O.ownershipNotice(c),/acquirer not verified/);assert.equal(T.scoreCriterion(c,{criterion:'Stage',values:['Series B']}).points,0);});
});
