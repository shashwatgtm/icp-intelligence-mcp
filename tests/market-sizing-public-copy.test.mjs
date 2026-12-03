import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import api from '../netlify/functions/api.mjs';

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

const calculatorFaq = 'Is there a free TAM, SAM and SOM calculator I can use inside Claude?';
const { document: landing } = parseHTML(read('public/index.html'));
const visibleFaq = [...landing.querySelectorAll('details')].find(node => node.querySelector('summary')?.textContent === calculatorFaq).querySelector('p').textContent;
const structuredFaq = [...landing.querySelectorAll('script[type="application/ld+json"]')]
  .flatMap(script => JSON.parse(script.textContent)['@graph'] ?? [])
  .find(node => node['@type'] === 'FAQPage').mainEntity
  .find(question => question.name === calculatorFaq).acceptedAnswer.text;

test('the landing page describes the inputs for TAM, SAM and SOM in both versions of the FAQ', () => {
  assert.equal(visibleFaq, structuredFaq);
  assert.match(visibleFaq, /number of companies that could buy by your annual contract value to get TAM./);
  assert.match(visibleFaq, /Supply your ICP match rate to calculate SAM./);
  assert.match(visibleFaq, /Supply both your ICP match rate and your year 1 share target to calculate SOM./);
});

const faqCases = [
  {
    // 120 × $25,000 = $3,000,000 TAM. Neither downstream calculation has the required rates.
    name: 'company count and contract value alone',
    input: { total_potential_companies: 120, average_contract_value: 25000 },
    totals: ['TAM = $3.0M'],
    missing: ['icp percentage', 'year1 market share target'],
  },
  {
    // 240 × $15,000 = $3,600,000 TAM and 12.5% of that is $450,000 SAM. There is no share to calculate SOM.
    name: 'an ICP match rate alone',
    input: { total_potential_companies: 240, average_contract_value: 15000, icp_percentage: 12.5 },
    totals: ['TAM = $3.6M', 'SAM = $450K'],
    missing: ['year1 market share target'],
  },
  {
    // 100 × $20,000 = $2,000,000 TAM, half is $1,000,000 SAM and 0% of $1,000,000 is $0 SOM.
    name: 'a match rate and explicit zero share',
    input: { total_potential_companies: 100, average_contract_value: 20000, icp_percentage: 50, year1_market_share_target: 0 },
    totals: ['TAM = $2.0M', 'SAM = $1.0M', 'SOM = $0'],
    missing: [],
  },
];

for (const { name, input, totals, missing } of faqCases) {
  test('the browser calculator agrees with the FAQ for ' + name, async () => {
    const tool = 'tam_sam_som_calculator';
    const response = await api(new Request('https://offline.invalid/api/tools/' + tool, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ input }),
    }), { params: { tool } });
    assert.equal(response.status, 200);
    const { text } = await response.json();
    assert.deepEqual([...text.matchAll(/^### \*\*((?:TAM|SAM|SOM) = \$[\d,.]+[KMB]?)\*\*/gm)].map(match => match[1]), totals);
    assert.deepEqual([...text.matchAll(/^MISSING: (.*)$/gm)].map(match => match[1]), missing);
  });
}
