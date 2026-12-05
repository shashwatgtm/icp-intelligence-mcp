import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, fact, day } from './r10-fixtures.mjs';
test('R10 fix 11: partner programme certification and listing score as partnership, before expansion', () => {
  for (const title of ['Velvet Orbit becomes a certified Copper Halo partner', 'Velvet Orbit joins the Copper Halo partner programme', 'Velvet Orbit expands its services as a listed Copper Halo partner', 'Velvet Orbit is listed as a partner of Copper Halo']) {
    assert.equal(L.triggerOf(title,co()), 'news');
    const trigger = T.triggersOf(co({ news: [fact('expansion', `"${title}" (published ${day})`)] }))[0];
    assert.equal(trigger.kind, 'company post'); assert.equal(trigger.points, 0);
  }
  assert.equal(L.triggerOf('Velvet Orbit opened an office in Oslo',co()), 'expansion');
});
