// Uniqueness rebuild (4 Dec 2026): the call time company lookups, tested offline with recorded style responses.
// Real companies only; every figure in these responses is a test value shaped like the source's own format.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const L = require('../dist/lookup.js');
const T = require('../dist/lookup-tools.js');

test('cleanDomain keeps company domains and refuses person profile hosts and local names', () => {
  assert.equal(L.cleanDomain('https://www.BrowserStack.com/pricing'), 'browserstack.com');
  assert.equal(L.cleanDomain('linkedin.com/in/someone'), undefined);
  assert.equal(L.cleanDomain('localhost'), undefined);
  assert.equal(L.cleanDomain('10.0.0.1'), undefined);
  assert.equal(L.cleanDomain('not a domain'), undefined);
});

test('readPage drops contact data, cookie text and script blocks, and keeps short verbatim text', () => {
  const html = '<title>Acme</title><meta name="description" content="Spend software"><script>var x="<p>hidden text that is long enough to count</p>"</script><p>We help finance teams close the books faster every month.</p><p>Call us on +44 20 7946 0000 for a demo of the product today.</p><p>We use cookies to improve your experience on this website today.</p>';
  const r = L.readPage(html);
  assert.deepEqual(r.blocks, ['We help finance teams close the books faster every month.']);
  assert.equal(r.description, 'Spend software');
});

test('techHints names only known vendors seen in script and link tags', () => {
  const html = '<script src="https://js.hs-scripts.com/123.js"></script><link href="https://cdn.segment.com/a.js"><script src="https://unknown.example-cdn.net/x.js"></script>';
  assert.deepEqual(L.techHints(html), ['HubSpot', 'Segment']);
});

test('safeUrl passes only http(s) and encodes characters that could break a link', () => {
  assert.equal(L.safeUrl('javascript:alert(1)'), '');
  assert.equal(L.safeUrl('https://a.com/x(1)'), 'https://a.com/x%281%29');
});

test('triggerOf tags news titles by type', () => {
  assert.equal(L.triggerOf('Acme raises $20 million Series B'), 'funding');
  assert.equal(L.triggerOf('Acme appoints new CFO'), 'leadership change');
});

test('buyer_group_analyzer lookup section cites Wikidata facts and never invents a missing source', async () => {
  const realFetch = globalThis.fetch;
  const json = (o) => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes('wbsearchentities')) return json({ search: [{ id: 'Q1653258' }] });
    if (u.includes('wbgetentities') && u.includes('props=claims')) return json({ entities: { Q1653258: { id: 'Q1653258', labels: { en: { value: 'ICICI Bank' } }, descriptions: { en: { value: 'Indian bank' } }, claims: {
      P31: [{ mainsnak: { datavalue: { value: { id: 'Q22687' } } } }], P17: [{ mainsnak: { datavalue: { value: { id: 'Q668' } } } }],
      P414: [{ mainsnak: { datavalue: { value: { id: 'Q13677' } } }, qualifiers: { P249: [{ datavalue: { value: 'IBN' } }] } }],
      P856: [{ mainsnak: { datavalue: { value: 'https://www.icicibank.com' } } }] } } } });
    if (u.includes('wbgetentities')) return json({ entities: { Q22687: { labels: { en: { value: 'bank' } } }, Q668: { labels: { en: { value: 'India' } } }, Q13677: { labels: { en: { value: 'New York Stock Exchange' } } } } });
    return new Response('unavailable', { status: 503 });
  };
  try {
    const r = await T.lookupSection('buyer_group_analyzer', { target_company: 'ICICI Bank', target_domain: 'icicibank.com', product_category: 'external threat monitoring' });
    assert.ok(r.companies === 1 && r.found > 0);
    assert.match(r.text, /Listed on New York Stock Exchange \(IBN\)/);
    assert.match(r.text, /\[Wikidata\]\(https:\/\/www\.wikidata\.org\/wiki\/Q1653258\), fetched /);
    assert.match(r.text, /Company website unavailable \(HTTP 503\)/);
    assert.match(r.text, /Relationship \(R\) is not read from public data/);
    assert.doesNotMatch(r.text, /\b\d{2,3}% of\b/);
  } finally { globalThis.fetch = realFetch; }
});

test('with no company to look up, the section says so and looks nothing up', async () => {
  const r = await T.lookupSection('account_prioritization', { accounts: [{ name: 'a regional bank', fit_score: 50 }] });
  assert.equal(r.companies, 0);
  assert.match(r.text, /No account was given with a website domain/);
});
