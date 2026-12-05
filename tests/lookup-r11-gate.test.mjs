import test from 'node:test';
import assert from 'node:assert/strict';
import { require, L, T, S, co, fact, page, at, day, network, json } from './r10-fixtures.mjs';
const G = require('../dist/evidence-gate.js');
const B = require('../dist/buyer-roles.js');

test('R11 a: unrelated facts cannot fill business/product criteria; precise missing kinds and zero points', () => {
  const c = co({ facts: [fact('country', 'United Kingdom', { source: 'Wikidata' }), fact('founded', '2018')] });
  const cell = T.scoreCriterion(c, { criterion: 'Business model', values: ['United Kingdom'] });
  assert.equal(cell.points, 0); assert.equal(cell.verified, false);
  assert.match(cell.missing, /homepage description.*pricing page.*business claim/);
  assert.doesNotMatch(cell.missing, /founding|country/);
  c.pages.push(page('home', 'Velvet Orbit', 'B2B software for logistics businesses'));
  const yes = T.scoreCriterion(c, { criterion: 'Product type', values: ['software'] });
  assert.equal(yes.points, 15); assert.equal(yes.verified, true); assert.equal(yes.fact.field, 'homepage');
});
test('R11 gate: B2B model requires buyer-side evidence; an announcement cannot stand in for job postings',()=>{
  const c=co({pages:[page('home','Consumer software','Software for consumers')]});
  assert.equal(T.scoreCriterion(c,{criterion:'Business model',values:['B2B software']}).points,0);
  const hiring=co({news:[fact('hiring',`12 engineering roles opened in a hiring burst (published ${day})`)]});
  assert.equal(T.scoreCriterion(hiring,{criterion:'Hiring burst',values:['10+ roles']}).points,0);
  assert.doesNotMatch(B.buyerRolesFor('sales software','Head Example Placeholder').champion,/Example Placeholder/);
});
test('R11 b: one of four verified criteria suppresses total; unknowns never inflate denominator', () => {
  const cells = [{ weight: 25, points: 25, verified: true }, ...Array.from({length:3}, () => ({ weight: 25, points: 0, missing: 'no evidence' }))];
  assert.equal(G.verifiedHeadline(cells, cells.map(() => ({ importance: 'critical' }))).text, 'not scored: too few verified criteria; 1 of 4 criteria verified');
  cells[1] = { weight: 25, points: 25, verified: true };
  assert.equal(G.verifiedHeadline(cells, []).text, 'Score: 50 of 100; 2 of 4 criteria verified');
});
test('R11 c: compliance notices and unproved event labels score zero for an unrelated seller', () => {
  const c = co({ news: [fact('late filing notice', `SEC NT 10-Q filed ${day} (notification of late filing)`, { source:'SEC EDGAR' }), fact('funding', `General funding ideas (published ${day})`, {url:'https://velvet-orbit.test/ideas'})] });
  G.withSellerScope({product_category:'developer testing software'}, () => assert.deepEqual(T.triggersOf(c).map(t => t.points), [0,0]));
  G.withSellerScope({product_category:'regulatory filing compliance software'}, () => assert.equal(T.triggersOf(c)[0].points, 10));
});
test('R11 d: last six months applies to source collection and trigger scoring, with default labelled', async () => {
  const date = new Date(); date.setUTCMonth(date.getUTCMonth()-4); const old = date.toISOString().slice(0,10);
  await network(async url => url.endsWith('/feed') ? new Response(`<rss><item><title>Velvet Orbit raised Series B funding on ${old}</title><link>https://velvet-orbit.test/round</link><pubDate>${old}</pubDate></item></rss>`) : json({},404), async () => {
    const c = co({ hints: { feeds:['https://velvet-orbit.test/feed'], boards:[] } });
    await G.withSellerScope({product_category:'sales software', notes:'Use last 6 months'}, async () => { await S.siteActivity(c,c.domain); assert.equal(T.triggersOf(c)[0].points,20); assert.match(G.windowLabel(),/last 6 months/); });
    assert.equal(T.triggersOf(c).length,0); assert.match(G.windowLabel(),/default 90 days/);
  });
  assert.equal(G.sellerScope({notes:'since March'}, new Date('2026-12-05')).from,'2026-03-01');
  assert.equal(G.sellerScope({notes:'in 2025'}, new Date('2026-12-05')).to,'2025-12-31');
});
test('R11 e: industry vendor and consumer service fail the shared peer gate', () => {
  const make = text => co({wikidata:{industryIds:['Q880012'],industries:['logistics'],instanceIds:['Q783794'],website:'https://peer-fixture.test'},pages:[page('home','',text)]});
  const seed = make('Logistics operator serving businesses');
  assert.equal(G.peerGate(seed,make('Software platform for logistics businesses')).verified,false);
  assert.equal(G.peerGate(seed,make('Logistics service for consumers')).verified,false);
  assert.equal(G.peerGate(seed,make('Logistics operator for businesses')).verified,true);
  assert.equal(T.compareLookalikeEvidence(seed,make('Software platform for logistics businesses')).strong,false);
});
test('R11 f: role and hiring triggers follow seller buyer, never dental clinic customers or busiest team', () => {
  const roles = B.buyerRolesFor('sales software for software vendors serving dental clinics');
  assert.equal(roles.champion,'Sales Operations Lead'); assert.doesNotMatch(JSON.stringify(roles),/clinic|dental/);
  assert.equal(B.buyerRolesFor('sales software','VP of Revenue').champion,'VP of Revenue');
  const c = co({ hiring: {recent30:12,recentTeams:[['Engineering',12]]}, news:[fact('hiring',`12 roles first published in 30 days, newest ${day}`,{source:'Lever job board'})] });
  G.withSellerScope({product_category:'sales software'},()=>assert.equal(T.triggersOf(c)[0].points,0));
});
test('R11 hiring: undated board entries cannot inflate a criterion; explicit role in notes overrides default',()=>{
  const c=co({hiring:{board:'Lever',url:'https://jobs.lever.co/fixture',at,total:100,datedTotal:1,datedTeams:[['Sales',1]],teams:[['Sales',100]],recent30:1,recentTeams:[['Sales',1]],newest:day,capped:false}});
  assert.equal(T.scoreCriterion(c,{criterion:'Hiring',values:['10+ roles']}).points,0);
  G.withSellerScope({product_category:'sales software',notes:'Buyer role: VP of Revenue; last 6 months'},()=>assert.equal(B.buyerRolesFor('sales software').champion,'VP of Revenue'));
});
test('R11 live e integration: only in-region peers pass; vendor and consumer candidates are omitted', async () => {
  const lookup = L.companyLookupOrGuess, website = L.website, live = S.liveSite;
  const wd = {id:'Q880011',instanceIds:['Q783794'],website:'https://seed-loom.test',industries:['logistics'],industryIds:['Q880012'],countries:['Germany'],countryIds:['Q183'],listed:[],parent:[],subsidiaries:[]};
  L.companyLookupOrGuess = async () => co({wikidata:wd,pages:[page('home','Seed Loom','Logistics operator for businesses')]});
  L.website = async () => '';
  S.liveSite = async site => ({ok:true,url:site,why:'',page:page('home','',site.includes('vendor') ? 'Software platform for logistics businesses' : site.includes('consumer') ? 'Logistics services for consumers' : 'Logistics operator for businesses')});
  const binding = (name,id) => ({itemLabel:{value:name},item:{value:`http://www.wikidata.org/entity/${id}`},site:{value:`https://${name.toLowerCase()}.test`},n:{value:'1'},industryIds:{value:'Q880012'},businessIds:{value:'Q783794'},countryIds:{value:name==='AwayPeer'?'Q30':'Q183'}});
  try { await network(async url => {
    if (!url.includes('sparql')) return json({},404);
    const local = decodeURIComponent(url).includes('VALUES ?ctry { wd:Q183 }');
    return json({results:{bindings:local ? [binding('LocalPeer','Q880013'),binding('Vendor','Q880014'),binding('Consumer','Q880015'),binding('AwayPeer','Q880016')] : [binding('AwayPeer','Q880016')]}});
  }, async () => {
    const out = await T.lookupSection('lookalike_signal_generator',{best_customer_domain:'seed-loom.test',icp_firmographics:{locations:['Germany']},count:5});
    assert.match(out.text,/1 of 4 candidates passed/);
    assert.doesNotMatch(out.text,/- AwayPeer:/);
    assert.match(out.text,/- LocalPeer:/);
    assert.doesNotMatch(out.text,/- Vendor:|- Consumer:/);
    assert.match(out.text,/business buyers; shared industry class logistics/);
  }); } finally { L.companyLookupOrGuess=lookup; L.website=website; S.liveSite=live; }
});
test('R11 integration: live scoring prints not scored with one of four verified and source fact beside points', async () => {
  await network(async url => url === 'https://r11-maple-fixture.com/' ? new Response('<title>Maple Loom</title><meta name="description" content="B2B software for logistics companies">') : json({},404), async () => {
    const out = await T.lookupSection('icp_scoring_model',{test_accounts:['r11-maple-fixture.com'],scoring_criteria:[{criterion:'Product type',values:['software'],importance:'critical'}, {criterion:'Funding stage',values:['Series B'],importance:'critical'}, {criterion:'Employees',values:['100-200'],importance:'important'}, {criterion:'Country',values:['Germany'],importance:'important'}]});
    assert.match(out.text,/not scored: too few verified criteria; 1 of 4 criteria verified/);
    assert.match(out.text,/B2B software for logistics companies.*Company website/);
    assert.doesNotMatch(out.text,/Score: 25 of 25|100%/);
  });
});
