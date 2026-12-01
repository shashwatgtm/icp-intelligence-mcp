import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseHTML } from 'linkedom';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

for (const path of ['README.md', 'public/docs/index.html', 'public/faq/index.html', 'public/index.html', 'public/connect/index.html']) {
  test(path + ' tells sellers which rates they need for full sizing', () => {
    const copy = read(path);
    assert.match(copy, /ICP match rate/);
    assert.match(copy, /Year 1 share target/);
    assert.doesNotMatch(copy, /a labelled example \(30% and 3%\)|Left out, (?:30|3) is used|rate you leave out is filled/);
  });
}

test('the connector calculator retains all four dates from the sync snapshot', () => {
  // These are separate published values in the live sync, even though they describe the same calculator.
  const { document } = parseHTML(read('public/tools/tam-sam-som-calculator/index.html'));
  const dateTime = document.querySelector('.hx-byline time');
  assert.equal(dateTime.getAttribute('datetime'), '2026-11-19');
  assert.equal(dateTime.textContent, '19 November 2026');
  const schema = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  assert.equal(schema['@graph'].find(node => node['@type'] === 'WebPage').dateModified, '2026-11-22');
  assert.match(document.getElementById('ex-h').nextElementSibling.textContent, /^Generated on 12 November 2026\b/);
  // The directory discovery draft carries the same date on the canonical apex URL.
  assert.match(read('public/sitemap.xml'), /<loc>https:\/\/(?:icp-intelligence\.gtmhelix\.com\/tools|gtmhelix\.com\/tools\/icp-intelligence)\/tam-sam-som-calculator\/<\/loc><lastmod>2026-11-21<\/lastmod>/);
});

test('the connector illustration shows TAM and both missing rate prompts', () => {
  const { document } = parseHTML(read('public/connect/index.html'));
  const example = document.getElementById('v12d').closest('figure');
  // 12,000 companies × $8,000 per company = $96,000,000. Neither downstream amount can be calculated.
  assert.match(example.textContent, /TAM: 12,000 x \$8,000 = \$96\.0M/);
  assert.match(example.textContent, /MISSING: ICP match rate/);
  assert.match(example.textContent, /MISSING: Year 1 share target/);
  assert.doesNotMatch(example.textContent, /(?:SAM|SOM): \$|\b(?:30|3)%/);
});
