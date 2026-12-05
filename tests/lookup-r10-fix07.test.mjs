import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, fact, day } from './r10-fixtures.mjs';
test('R10 fix 07: topic words and plan names alone are company posts with zero points', () => {
  for (const [field, title] of [['funding', 'Funding outlook and valuation commentary'], ['product launch', 'Enterprise plan pricing'], ['acquisition', 'Acquisition market commentary'], ['outage or breach', 'Security controls for reliable software']]) {
    const triggers = T.triggersOf(co({ news: [fact(field, `"${title}" (published ${day})`)] }));
    assert.equal(triggers[0].kind, 'company post'); assert.equal(triggers[0].points, 0);
  }
  for (const [title, kind] of [['Velvet Orbit raised a Series C round', 'funding'], ['Velvet Orbit acquires Copper Halo', 'acquisition'], ['Velvet Orbit introduces a team plan', 'product launch'], ['Velvet Orbit reports a service outage', 'outage or breach']]) assert.equal(L.triggerOf(title), kind);
});
test('R10 fix 07: earlier event year overrides a recent publication date', async () => {
  const c = co({ news: [fact('funding', `"Velvet Orbit reflects on its Series B round closed in 2021" (published ${day})`)] });
  assert.equal(L.newsDate(c.news[0]), '2021'); assert.equal(T.triggersOf(c).length, 0);
  const lookup = L.companyLookup; L.companyLookup = async () => c;
  try {
    const answer = await T.lookupSection('account_prioritization', { accounts: [{ name: 'Velvet Orbit', domain: 'velvet-orbit.test', fit_score: 50 }] });
    assert.match(answer.text, /older dated fact \(2021\)/); assert.doesNotMatch(answer.text, /\+20 funding/);
  } finally { L.companyLookup = lookup; }
});
test('R10 fix 07: an event with a full date uses that date; undated items never score', () => {
  assert.equal(L.statedEventDate('Velvet Orbit raised Series C on May 12, 2022'), '2022-05-12');
  assert.equal(T.triggersOf(co({ news: [fact('funding', 'Velvet Orbit raised Series C')] }))[0].points, 0);
});
