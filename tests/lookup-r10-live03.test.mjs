import test from 'node:test';
import assert from 'node:assert/strict';
import { S, co, json, network } from './r10-fixtures.mjs';
const company = () => co({ name: 'Fern Comet', domain: 'fern-comet-fixture.com', regCountry:'United Kingdom' });
for (const board of ['Greenhouse', 'Lever', 'Ashby']) test(`R10 live 03: ${board} organization metadata and country tie an otherwise anonymous job list`, async () => {
 await network(async url => {
  const u = new URL(url); if (!u.pathname.includes('ferncomet')) return json({}, 404);
  if (board === 'Greenhouse' && u.hostname.includes('greenhouse')) {
   if (u.pathname.endsWith('/departments')) return json({ departments: [{ name: 'Engineering', jobs: [{ id: 1, title: 'Platform Engineer', location:{name:'London, United Kingdom'} }] }] });
   if (u.pathname.endsWith('/ferncomet')) return json({ name: 'Fern Comet Inc.' });
  }
  if (board === 'Lever' && u.hostname === 'api.lever.co') return json([{ text: 'Platform Engineer', organizationName: 'Fern Comet', descriptionPlain: 'Build internal tools.', categories: {location:'London, United Kingdom'} }]);
  if (board === 'Ashby' && u.hostname === 'api.ashbyhq.com') return json({ organization: { name: 'Fern Comet' }, jobs: [{ title: 'Platform Engineer', location:{name:'London, United Kingdom'}, descriptionPlain: 'Build internal tools.', location:'London, United Kingdom' }] });
  return json({}, 404);
 }, async () => { const c = company(); await S.jobBoards(c, c.domain, c.name); assert.equal(c.hiring?.board, board); assert.equal(c.hiring.total, 1); assert.match(c.hiring.how, /board metadata names Fern Comet/); });
});
test('R10 live 03: Greenhouse content=true supplies identity when board metadata is absent', async () => {
 let contentRead = false;
 await network(async url => {
  if (!url.includes('greenhouse.io/v1/boards/ferncomet/')) return json({}, 404);
  if (url.endsWith('/departments')) return json({ departments: [{ name: 'Engineering', jobs: [{ id: 1, title: 'Platform Engineer', location:{name:'London, United Kingdom'} }] }] });
  if (url.endsWith('/jobs?content=true')) { contentRead = true; return json({ jobs: [{ content: '&lt;p&gt;We build products at Fern Comet.&lt;/p&gt;' }] }); }
  return json({}, 404);
 }, async () => { const c = company(); await S.jobBoards(c, c.domain, c.name); assert.equal(contentRead, true); assert.equal(c.hiring?.total, 1); });
});
test('R10 live 03: Lever board-page metadata is usable when the postings API omits organization', async () => {
 await network(async url => {
  if (!url.includes('/ferncomet')) return json({}, 404);
  if (url.includes('api.lever.co')) return json([{ text: 'Platform Engineer', descriptionPlain: 'Build internal tools.', categories: {location:'London, United Kingdom'} }]);
  if (url.includes('jobs.lever.co')) return new Response('<title>Fern Comet | Careers</title>');
  return json({}, 404);
 }, async () => { const c = company(); await S.jobBoards(c, c.domain, c.name); assert.equal(c.hiring?.board, 'Lever'); assert.match(c.hiring.how, /board metadata/); });
});
test('R10 live 03: a guessed slug and unrelated metadata or content are still insufficient', async () => {
 await network(async url => url.includes('api.ashbyhq.com') ? json({ organizationName: 'Other Fern Works', jobs: [{ title: 'Platform Engineer', location:{name:'London, United Kingdom'}, descriptionPlain: 'Build internal tools.', location:'London, United Kingdom' }] }) : json({}, 404), async () => {
  const c = company(); await S.jobBoards(c, c.domain, c.name); assert.equal(c.hiring, undefined);
 });
});
