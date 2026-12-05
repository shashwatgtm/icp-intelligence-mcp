import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, require, co, page, network, json } from './r10-fixtures.mjs';
const { buyerRolesFor } = require('../dist/buyer-roles.js');
test('R10 fix 12: purchase function selects roles without the customer industry', () => {
  assert.equal(buyerRolesFor('payroll automation for hotel software vendors').champion, 'People Operations Lead');
  assert.equal(buyerRolesFor('CRM for healthcare analytics vendors').champion, 'Sales Operations Lead');
});
test('R10 fix 12: target customer-industry pages cannot replace the seller buyer roles', async () => {
  const lookup = L.companyLookupOrGuess;
  L.companyLookupOrGuess = async () => co({ pages: [page('home', 'Velvet Orbit hospitality software', 'Hotel revenue teams use our platform.')] });
  try {
    const answer = await T.lookupSection('buyer_group_analyzer', { target_domain: 'velvet-orbit.test', product_category: 'payroll automation', typical_champion: 'Head of People Operations' });
    assert.match(answer.text, /Champion: Head of People Operations/);
    assert.match(answer.text, /People function budget owner/);
    assert.doesNotMatch(answer.text, /Hotel Revenue|Hotel Manager|Clinical/);
  } finally { L.companyLookupOrGuess = lookup; }
});

test('R10 fix 12: complete tool output keeps seller purchase roles across both blocks', async () => {
  const { default: handler } = await import('../netlify/functions/mcp.mjs');
  const lookup = L.companyLookupOrGuess, off = globalThis.__HELIX_LOOKUP_OFF__;
  L.companyLookupOrGuess = async () => co({ pages: [page('home', 'Hospitality software', 'Hotel teams use our software.')] });
  globalThis.__HELIX_LOOKUP_OFF__ = false;
  try { await network(async url => {
    const u = new URL(url);
    if (u.hostname === 'velvet-orbit-fixture.com' && u.pathname === '/') return new Response('<title>Velvet Orbit | Hospitality software</title>');
    if (u.pathname === '/robots.txt') return new Response('');
    return json({}, 404);
  }, async () => {
    const response = await handler(new Request('https://local.invalid/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'buyer_group_analyzer', arguments: { target_domain: 'velvet-orbit-fixture.com', product_category: 'payroll automation for hospitality software vendors' } } }) }));
    const data = await response.json();
    const text = data.result.content.map(c => c.text || '').join('\n');
    assert.match(text, /People Operations Lead/); assert.doesNotMatch(text, /Hotel Manager|Revenue Manager|Clinical/);
  }); } finally { L.companyLookupOrGuess = lookup; globalThis.__HELIX_LOOKUP_OFF__ = off; }
});
