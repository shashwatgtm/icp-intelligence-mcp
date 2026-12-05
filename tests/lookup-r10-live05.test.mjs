import test from 'node:test';
import assert from 'node:assert/strict';
import { L, S, T, co, day, json, network } from './r10-fixtures.mjs';
const clutter = /outdated|upgrade your browser|we use cookies|accept all|reject all|manage preferences|skip to content|cookie settings/i;
const headline = 'Maple Lantern launches a workflow planner';
test('R10 live 05: browser, consent and navigation text are removed before titles and summaries are quoted', () => {
 const html = `<title>Your browser is outdated. Upgrade your browser to continue.</title>
 <meta name="description" content="We use cookies to improve this website. Accept all. Maple Lantern introduces planning software.">
 <nav><h1>Products and Solutions Navigation</h1><p>Skip to content and explore product categories.</p></nav>
 <div id="cookie-banner"><div><p>Manage preferences for this website.</p></div><p>Reject all cookies and close this message.</p></div>
 <div role="navigation"><p>Products | Solutions | Careers | Contact us</p></div>
 <h1>${headline}</h1><p>The new planner connects purchasing and approval workflows.</p>`;
 const p = L.readPage(html);
 assert.equal(p.title, headline);
 assert.equal(p.description, 'Maple Lantern introduces planning software.');
 assert.deepEqual(p.blocks, [headline, 'The new planner connects purchasing and approval workflows.']);
 assert.doesNotMatch(JSON.stringify(p), clutter);
 assert.equal(L.cleanPageQuote('Home | Products | Maple Lantern launches a planner | Cookie settings'), 'Maple Lantern launches a planner');
});
test('R10 live 05: real browser-security and consent-product content is retained', () => {
 const p = L.readPage('<title>Maple Lantern | Browser security software</title><p>Our consent software helps teams audit privacy decisions across products.</p>');
 assert.equal(p.title, 'Maple Lantern | Browser security software');
 assert.deepEqual(p.blocks, ['Our consent software helps teams audit privacy decisions across products.']);
});
test('R10 live 05: structured and HTML newsroom titles pass through the same quote cleaner', () => {
 const items = L.newsItems(`<script type="application/ld+json">{"title":"Home | ${headline} | Accept all","datePublished":"${day}"}</script><article><time datetime="${day}"></time><h2>Upgrade your browser. Maple Lantern introduces an approval service</h2></article>`);
 assert.deepEqual(items.map(x => x.title), [headline, 'Maple Lantern introduces an approval service']);
});
test('R10 live 05: encoded feed markup and plain summaries cannot leak page clutter into trigger output', async () => {
 const xml = `<rss><channel><item><title>Home | ${headline} | Accept all</title><link>https://maple-lantern-fixture.com/news/planner</link><pubDate>${day}</pubDate><description><![CDATA[<nav>Products | Contact us</nav><div class="cookie-consent"><p>We use cookies to improve this website.</p><button>Accept all</button></div><p>Upgrade your browser.</p><p>The planner is now available for operations teams.</p>]]></description></item></channel></rss>`;
 const item = S.parseFeed(xml)[0]; assert.equal(item.title, headline); assert.equal(item.summary, 'The planner is now available for operations teams.');
 assert.equal(L.cleanPageQuote('&lt;nav&gt;Home | Contact us&lt;/nav&gt;Your browser is outdated. Maple Lantern introduces a planner.'), 'Maple Lantern introduces a planner.');
 await network(async url => url.endsWith('/feed') ? new Response(xml) : new Response('', { status: 404 }), async () => {
  const c = co({ name: 'Maple Lantern', domain: 'maple-lantern-fixture.com', hints: { feeds: ['https://maple-lantern-fixture.com/feed'], boards: [] } });
  await S.siteActivity(c, c.domain);
  const triggers = T.triggersOf(c); assert.equal(triggers[0].kind, 'product launch'); assert.equal(triggers[0].points, 5);
  assert.match(triggers[0].text, /Maple Lantern launches a workflow planner/); assert.doesNotMatch(triggers[0].text, clutter);
 });
});
