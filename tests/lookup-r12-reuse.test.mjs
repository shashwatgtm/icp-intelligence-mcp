import test from 'node:test';
import assert from 'node:assert/strict';
import {require,T,L,co,fact,page,day,network,json} from './r10-fixtures.mjs';
const G=require('../dist/evidence-gate.js');
test('R12 reuse: infobox and SEC industry facts answer industry and customer-type criteria',()=>{
 for(const f of [fact('infobox industry','Computer programming and IT services',{source:'Wikipedia',url:'https://en.wikipedia.org/wiki/Cedar_Fixture'}),fact('SEC industry code','7371 Computer programming services',{source:'SEC EDGAR'}),fact('industry','IT services',{source:'Wikidata'})]){
  const c=co({facts:[f]});for(const criterion of ['Industry','Customer type']){const cell=T.scoreCriterion(c,{criterion,values:['IT services']});assert.equal(cell.points,15);assert.equal(cell.fact.url,f.url);}
 }
 const c=co({pages:[page('home','IT services for businesses','Computer programming services')]});assert.equal(T.scoreCriterion(c,{criterion:'Customer type',values:['IT services']}).points,15);
 assert.ok(G.CLAIM_FACTS.customer.includes('industry record'));
});
test('R12 reuse: an employee statement already read on the company page fills headcount',()=>{
 const c=co({pages:[page('about','About Velvet Orbit','We have 240 employees as of 2026.')]});
 const cell=T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']});assert.equal(cell.points,15);assert.equal(cell.fact.source,'Company website');assert.equal(cell.fact.url,'https://velvet-orbit.test/about');assert.match(cell.shown,/240.*2026/);
 const client=co({pages:[page('home','Our customers','Software for companies with 240 employees.')]});assert.equal(T.scoreCriterion(client,{criterion:'Employees',values:['200 to 500']}).verified,false);
 for(const text of ['We have 240 customers.','We have 240 offices.','Our team of 240 customers.']){const c=co({pages:[page('about','About Velvet Orbit',text)]});const result=T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']});assert.equal(result.verified,false,text);assert.equal(result.points,0,text);}
 for(const text of ['We have 240 staff.','We employ 240 people.']){const c=co({pages:[page('about','About Velvet Orbit',text)]});assert.equal(T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']}).points,15,text);}
 const range=co({pages:[page('about','Our team','We have 200 to 300 employees.')]});assert.equal(T.scoreCriterion(range,{criterion:'Employees',values:['250 to 400']}).verified,false);
 const bound=co({pages:[page('about','Our team','We have over 240 employees.')]});assert.equal(T.scoreCriterion(bound,{criterion:'Employees',values:['200 to 500']}).verified,false);
});
test('R12 reuse: undated Wikidata headcount is not a dated count',()=>{
 const c=co({facts:[fact('employees','240',{source:'Wikidata'})]});assert.equal(T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']}).verified,false);
 c.facts[0].event_date='2025';c.facts[0].value='240 (as of 2025)';assert.equal(T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']}).points,15);
});
test('R12 reuse: a Wikipedia official-site tie precedes article-name and country rules',async()=>{
 const c=co({domain:'cedar-reuse-fixture.com',name:'Cedar Brand',facts:[fact('country','France',{source:'GLEIF'})]});
 const wiki='{{Infobox company\n| name = Cobalt Legal Limited\n| website = https://cedar-reuse-fixture.com\n| location_country = United States\n| industry = IT services\n| num_employees = 240\n| num_employees_year = 2025\n| funding_round = Series A\n| funding_date = 2026-03-01\n}}';
 await network(async()=>json({parse:{wikitext:{'*':wiki}}}),()=>L.wikipediaListing(c,'Cobalt Legal Limited'));
 L.reconcileIdentity(c);assert.equal(T.scoreCriterion(c,{criterion:'Industry',values:['IT services']}).points,15);assert.equal(T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']}).points,15);assert.equal(T.scoreCriterion(c,{criterion:'Funding stage',values:['Series A']}).points,15);assert.equal(c.listingChecks.Wikipedia,true);
});
test('R12 reuse: Wikidata website identity and dated employee/funding claims survive differing typed context',async()=>{
 const domain='cedar-wikidata-fixture.com',c=co({domain,name:'Cedar Brand',facts:[fact('country','France',{source:'GLEIF'})]});
 const claim=value=>({mainsnak:{datavalue:{value}}});
 const date={datavalue:{value:{time:'+2026-03-01T00:00:00Z'}}};
 const entity={id:'Q990501',labels:{en:{value:'Cobalt Legal Limited'}},claims:{P856:[claim(`https://${domain}`)],P31:[claim({id:'Q783794'})],P17:[claim({id:'Q30'})],P452:[claim({id:'Q990502'})],P1128:[{...claim({amount:'+240'}),qualifiers:{P585:[date]}}],P793:[{...claim({id:'Q990503'}),qualifiers:{P585:[date]}}]}};
 await network(async url=>String(url).includes('query.wikidata.org')?json({results:{bindings:[{item:{value:'http://www.wikidata.org/entity/Q990501'}}]}}):String(url).includes('wbsearchentities')?json({search:[]}):json({entities:{Q990501:entity,Q783794:{labels:{en:{value:'company'}}},Q30:{labels:{en:{value:'United States'}}},Q990502:{labels:{en:{value:'IT services'}}},Q990503:{labels:{en:{value:'series A round'}}}}}),()=>L.wikidata(c,'Cedar Brand',domain));
 L.reconcileIdentity(c);assert.equal(c.wikidata.id,'Q990501');assert.equal(T.scoreCriterion(c,{criterion:'Employees',values:['200 to 500']}).points,15);assert.equal(T.scoreCriterion(c,{criterion:'Funding stage',values:['Series A']}).points,15);assert.equal(c.listingChecks.Wikidata,true);
});
test('R12 reuse: no exchange record requires all three completed source checks',()=>{
 const c=co();for(const source of ['Wikidata','Wikipedia']){(c.listingChecks??={})[source]=true;assert.equal(L.exchangeCheckNotice(c),'');}
 c.listingChecks['SEC EDGAR']=true;assert.match(L.exchangeCheckNotice(c),/^No exchange record:/);
 c.facts.push(fact('stock exchange','Fixture Exchange',{source:'Wikidata'}));assert.equal(L.exchangeCheckNotice(c),'');
});
test('R12 reuse: a dated round already in a filing fact can supply funding stage',()=>{
 const c=co({facts:[fact('funding round','Series B round',{source:'SEC EDGAR',event_date:day})]});const cell=T.scoreCriterion(c,{criterion:'Funding stage',values:['Series B']});assert.equal(cell.points,15);assert.equal(cell.fact.source,'SEC EDGAR');
 delete c.facts[0].event_date;assert.equal(T.scoreCriterion(c,{criterion:'Funding stage',values:['Series B']}).points,0);
});
