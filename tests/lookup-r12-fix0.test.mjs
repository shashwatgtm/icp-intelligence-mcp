import test from 'node:test';
import assert from 'node:assert/strict';
import { require, T, co, fact, page, day } from './r10-fixtures.mjs';
import handler from '../netlify/functions/mcp.mjs';
const B = require('../dist/buyer-roles.js');

test('R12 fix 0: legitimate seller champion titles survive the full tool handler', async () => {
  for (const champion of ['Finance Controller', 'Cloud Security Lead', 'QA Lead', 'Head of IT Infrastructure', 'Portfolio Manager', 'Manager, Operations', 'Head of Merchant Acquiring']) {
    const response = await handler(new Request('https://fixture.test/mcp', {method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'buyer_group_analyzer',arguments:{product_category:'workflow software',typical_champion:champion}}})}));
    const body = await response.json();
    const text = body.result.content.map(c => c.text || '').join('\n');
    assert.equal(body.result.isError, undefined);
    assert.ok(text.includes(`**Champion candidate you supplied**: ${champion}`));
    assert.ok(text.includes(`**Role**: ${champion}`));
    assert.equal(B.buyerRolesFor('workflow software', champion).champion, champion);
  }
  assert.equal(B.safeBuyerRole('Head Example Placeholder'), undefined);
});

test('R12 fix 0: hiring geography uses dated postings while headquarters needs registered country', () => {
  const c=co({facts:[fact('open roles','3 dated roles',{source:'Ashby job board'})],hiring:{board:'Ashby',total:3,places:[['London, United Kingdom',3]],teams:[],recentTeams:[],recent30:3,newest:day}});
  assert.equal(T.scoreCriterion(c,{criterion:'Region',values:['hires mostly in Europe']}).points,15);
  const hq=T.scoreCriterion(c,{criterion:'Headquarters',values:['Europe']});
  assert.equal(hq.verified,false); assert.equal(hq.points,0);
});

test('R12 fix 0: pricing claims cannot score from an industry containing credit', () => {
  const k={criterion:'Business model',values:['credit based'],importance:'critical'};
  const c=co({facts:[fact('industry','Credit services')]});
  assert.equal(T.scoreCriterion(c,k).points,0);
  c.pages.push(page('pricing','Pricing','Credit-based pricing per usage unit'));
  assert.equal(T.scoreCriterion(c,k).points,25);
  assert.equal(T.scoreCriterion(c,k).fact.url,'https://velvet-orbit.test/pricing');
});
