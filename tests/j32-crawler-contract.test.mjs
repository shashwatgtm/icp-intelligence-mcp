import assert from 'node:assert/strict';
import test from 'node:test';
import { crawlPublicWebsite } from '../dist/public-website.js';

const companyDomain = 'github.com';
const robots = (body) => ({ status: 200, contentType: 'text/plain', body });
const page = (body) => ({ status: 200, contentType: 'text/html', body });

test('a robots policy blocking all pages is checked before any page request', async () => {
  const requested = [];
  const result = await crawlPublicWebsite(companyDomain, {
    focus: 'icp',
    request: async (url) => {
      requested.push(url.pathname);
      return robots('User-agent: *\nDisallow: /\n');
    },
  });
  assert.deepEqual(result.pages, []);
  assert.ok(requested.length > 0);
  assert.ok(requested.every(path => path === '/robots.txt'));
});

test('a public website redirect to a different company does not leave the requested company', async () => {
  const requested = [];
  const result = await crawlPublicWebsite(companyDomain, {
    focus: 'revenue',
    request: async (url) => {
      requested.push(url);
      if (url.pathname === '/robots.txt') return robots('User-agent: *\nAllow: /\n');
      return { status: 302, location: 'https://developers.openai.com/' };
    },
  });
  assert.deepEqual(result.pages, []);
  assert.ok(requested.some(url => url.pathname === '/'));
  assert.ok(requested.every(url => /^([a-z0-9-]+\.)?github\.com$/.test(url.hostname)));
});

test('the crawler honors a more specific robots allow rule and caps the fetched pages', async () => {
  const requested = [];
  const products = Array.from({ length: 12 }, (_, index) => `/products/public-${index}`);
  const links = [...products, '/products/restricted']
    .map(path => `<a href="${path}">Product details</a>`).join('');
  const result = await crawlPublicWebsite(companyDomain, {
    focus: 'icp',
    request: async (url) => {
      requested.push(url.pathname);
      if (url.pathname === '/robots.txt') {
        return robots('User-agent: *\nDisallow: /products\nAllow: /products/public-\n');
      }
      if (url.pathname === '/') return page(`<!doctype html><main>${links}</main>`);
      if (products.includes(url.pathname)) return page('<!doctype html><main>Product information</main>');
      return { status: 404 };
    },
  });
  assert.ok(result.pages.length > 1);
  assert.ok(result.pages.length <= 8);
  assert.ok(!requested.includes('/products/restricted'));
});
