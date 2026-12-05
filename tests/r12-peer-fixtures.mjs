import assert from 'node:assert/strict';
import { require } from './r10-fixtures.mjs';
const L=require('../dist/lookup.js'), T=require('../dist/lookup-tools.js');
let serial=0;
export async function verifiedPeers({blocked=false,region=false,timeout=false}={}) {
  const q=`Q9988${++serial}`, at=new Date().toISOString(); let query='';
  const old={lookup:L.companyLookupOrGuess,website:L.website,get:L.getText};
  const seed={query:'cedar-fixture.test',domain:'cedar-fixture.test',name:'Cedar Fixture',facts:[{field:'industry',value:'credit bureau',source:'Wikidata',url:'https://www.wikidata.org/wiki/Q998800',fetched_at:at}],pages:[],news:[],tech:[],sources:[],ties:{how:[]},wikidata:{id:'Q998800',instanceIds:['Q783794'],website:'https://cedar-fixture.test',industries:['credit bureau'],industryIds:[q],countryIds:[],countries:[],parent:[],subsidiaries:[],listed:[]}};
  L.companyLookupOrGuess=async()=>structuredClone(seed); L.website=async()=>'';
  L.getText=async url=>{
    if(String(url).includes('query.wikidata.org')) { query+=decodeURIComponent(url); return {ok:true,status:200,url,text:JSON.stringify({results:{bindings:[['Q998801','Cobalt Fixture','Q145'],['Q998802','Maple Fixture','Q30']].map(([id,label,country])=>({item:{value:`http://www.wikidata.org/entity/${id}`},itemLabel:{value:label},site:{value:`https://${label.split(' ')[0].toLowerCase()}-fixture.test/`},desc:{value:'credit bureau'},businessIds:{value:'Q783794'},industryIds:{value:q},countryIds:{value:country}}))}})}; }
    return timeout?{ok:false,status:0,url,text:'',error:'timed out'}:blocked?{ok:false,status:403,url,text:''}:{ok:true,status:200,url,text:'<html><title>Credit bureau</title><body>'+('Company services. '.repeat(80))+'</body></html>'};
  };
  try {
    const r=await T.lookupSection('lookalike_signal_generator',{best_customer_domain:'cedar-fixture.test',icp_firmographics:{industries:['credit bureau'],...(region?{locations:['United Kingdom','Germany']}:{})}});
    if(region){assert.match(query,/wd:Q145/);assert.match(query,/wd:Q183/);assert.doesNotMatch(r.text,/Maple Fixture: \[/);assert.match(r.text,/outside the asked region/);}
    if(blocked||timeout){assert.doesNotMatch(r.text,/Cobalt Fixture: \[/);assert.match(r.text,timeout?/could not check.*timed out/:/403/);assert.doesNotMatch(r.text,/website not live/);}
    else assert.match(r.text,/Cobalt Fixture: \[cobalt-fixture.test\]/);
    return r;
  } finally {L.companyLookupOrGuess=old.lookup;L.website=old.website;L.getText=old.get;}
}
