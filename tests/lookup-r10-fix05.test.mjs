import test from 'node:test';
import assert from 'node:assert/strict';
import { S, co, day, json, network } from './r10-fixtures.mjs';
for (const board of ['Greenhouse', 'Lever', 'Ashby', 'Workable']) test(`R10 fix 05: ${board} accepts name slug with posting domain corroboration`, async () => {
  const seen = [];
  await network(async url => {
    seen.push(url);
    if (!url.includes('velvetorbit')) return json({}, 404);
    if (board === 'Greenhouse' && url.includes('greenhouse') && url.includes('/departments')) return json({ departments: [{ name: 'Engineering', jobs: [{ id: 1, title: 'Platform Engineer', company_name: 'Velvet Orbit', location: { name: 'Remote' }, first_published: day }] }] });
    if (board === 'Greenhouse' && url.includes('greenhouse') && url.includes('/jobs?content=true')) return json({ jobs: [{ content: 'Velvet Orbit at vo-fixture.com builds workflow software.' }] });
    if (board === 'Lever' && url.includes('api.lever')) return json([{ text: 'Platform Engineer', descriptionPlain: 'Velvet Orbit at vo-fixture.com builds workflow tools.', categories: { location: 'Remote' }, createdAt: Date.now() }]);
    if (board === 'Ashby' && url.includes('api.ashbyhq')) return json({ jobs: [{ title: 'Platform Engineer', descriptionPlain: 'Velvet Orbit at vo-fixture.com builds workflow tools.', location: 'Remote', publishedAt: day }] });
    if (board === 'Workable' && url.includes('workable')) return json({ jobs: [{ title: 'Platform Engineer', description: 'Velvet Orbit at vo-fixture.com builds workflow tools.', published_on: day }] });
    return json({}, 404);
  }, async () => {
    const c = co({ domain: 'vo-fixture.com' }); await S.jobBoards(c, c.domain, c.name);
    assert.equal(c.hiring?.board, board); assert.equal(c.hiring?.total, 1);
    assert.ok(seen.some(url => url.includes('velvetorbit')));
  });
});
test('R10 fix 05: guessed board with no company identity is rejected', async () => {
  await network(async url => url.includes('api.lever') ? json([{ text: 'Platform Engineer', descriptionPlain: 'An unrelated employer builds tooling.', categories: {} }]) : json({}, 404), async () => {
    const c = co(); await S.jobBoards(c, c.domain, c.name); assert.equal(c.hiring, undefined);
  });
});
