import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../netlify/functions/mcp.mjs';

const call = async (name, args) => {
  const response = await handler(new Request('http://localhost/mcp', {
    method:'POST', headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}}),
  }));
  const { result } = await response.json();
  return { result, text: result.content.map(item => item.text).join('\n') };
};

const score = values => call('icp_scoring_model',{product_category:'Warehouse management software',
  scoring_criteria:[{criterion:'Warehouse size',importance:'critical',values}]});

test('an exact measurable band builds the scorecard', async () => {
  // The one critical criterion is weighted 25. Its first level scores 25, and its last level scores zero.
  const { text } = await score(['50 to 99','under 50']);
  assert.match(text,/25 points/i);
  assert.match(text,/50 to 99/);
});

test('workflow notes about the value withhold the matrix and widget data', async () => {
  // The critical criterion supplies no second real value, so neither 25 nor zero points is assigned.
  for (const value of ['We still have this to fill in', 'Enter after the next call', 'Awaiting the final number', 'Does not apply here']) {
    const { text, result } = await score(['50 to 99',value]);
    assert.match(text,/MISSING:.*values/i);
    assert.doesNotMatch(text,/Scoring Matrix|maximum possible score|\d+ points|\*\*Tier\*\*/i);
    assert.equal(result._meta?.helixResults,undefined);
  }
});
