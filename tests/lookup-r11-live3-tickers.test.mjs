import test from 'node:test';
import assert from 'node:assert/strict';
import { L, json, network } from './r10-fixtures.mjs';
test('R11 live 3: SEC ticker catalogue is fetched once across concurrent and subsequent calls',async()=>{
  let count=0;
  await network(async url=>{
    if(url.includes('company_tickers.json')){count++;await new Promise(r=>setTimeout(r,20));return json({0:{cik_str:993201,title:'Tessellated Copper Inc.',ticker:'TSCF'}});}
    if(url.includes('/submissions/'))return json({name:'Tessellated Copper Inc.',website:'https://tessellated-copper-fixture.com',addresses:{business:{stateOrCountry:'CA'}},exchanges:['Example Exchange'],tickers:['TSCF'],filings:{recent:{form:[]}}});
    return json({},404);
  },async()=>{
    const plan={site:false,wikidata:false,gleif:false,signals:false};
    const results=await Promise.all([L.companyLookup('Tessellated Copper','tessellated-copper-fixture.com',plan),L.companyLookup('Tessellated Copper','tessellated-copper-fixture.com',plan)]);
    results.push(await L.companyLookup('Tessellated Copper','tessellated-copper-fixture.com',plan));
    assert.equal(count,1);for(const c of results)assert.equal(c.ties.cik,'993201');
  });
});
