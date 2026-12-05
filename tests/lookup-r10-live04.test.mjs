import test from 'node:test';
import assert from 'node:assert/strict';
import { L, T, co, day, at, json, network } from './r10-fixtures.mjs';
const trigger = extra => L.filingTrigger({ form: '8-K', date: day, items: '5.02,9.01', ...extra });
const scored = tr => T.triggersOf(co({ news: [{ ...tr, source: 'SEC EDGAR', url: 'https://www.sec.gov/Archives/edgar/data/93001/filing.htm', fetched_at: at }] }))[0];
test('R10 live 04: Item 5.02 alone and ordinary director or vice-president text remain dated governance at zero points', () => {
 for (const extra of [{}, { desc: 'Chief executive update' }, { text: 'The directors approved compensation changes.' }, { text: 'The senior vice president will take a new assignment.' }]) {
  const tr = trigger(extra); assert.equal(tr.field, 'leadership change');
  assert.equal(scored(tr).kind, 'leadership change'); assert.equal(scored(tr).points, 10); assert.equal(scored(tr).date, day);
 }
});
test('R10 live 04: chief executive, president and chief officer roles in filing text permit leadership points', () => {
 for (const role of ['chief executive', 'president', 'chief financial officer', 'CFO']) {
  const tr = trigger({ text: `<p>The ${role} will transition out of the role.</p>` });
  assert.equal(tr.field, 'leadership change'); assert.equal(scored(tr).points, 10);
  assert.match(tr.value, /filing text names the/); assert.doesNotMatch(tr.value, /transition out/);
 }
});
test('R10 live 04: Item 2.02 takes precedence over 5.02 even with an executive role', () => {
 const tr = trigger({ items: '5.02,2.02,9.01', text: 'The chief executive will transition out of the role.' });
 assert.equal(tr.field, 'leadership change'); assert.equal(scored(tr).points, 10);
 assert.match(tr.value, /: Item 2\.02/); assert.doesNotMatch(tr.value, /filing text names/);
});
test('R10 live 04: EDGAR reads a 5.02 document before classifying; unreadable documents remain governance', async () => {
 for (const [offset, body, want] of [[0, '<p>The chief operating officer will transition out of the role.</p>', 'leadership change'], [1, '<p>The directors amended their committee compensation policy.</p>', 'leadership change'], [2, null, 'leadership change']]) {
  let documentReads = 0;
  await network(async url => {
   if (url.includes('/submissions/')) return json({ name: 'Quartz Harbor', filings: { recent: { form: ['8-K'], filingDate: [day], items: ['5.02'], accessionNumber: ['0000093000-26-000001'], primaryDocument: ['filing.htm'] } } });
   documentReads++; return new Response(body || '', { status: body ? 200 : 403 });
  }, async () => {
   const c = co({ name: 'Quartz Harbor', wikidata: { cik: String(93000 + offset), countries: [], listed: [] } });
   await L.edgar(c, c.name);
   assert.equal(documentReads, 0); assert.equal(c.news[0].field, want);
   assert.equal(T.triggersOf(c)[0].points, want === 'governance' ? 0 : 10);
  });
 }
});
