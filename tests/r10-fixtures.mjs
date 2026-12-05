import { createRequire } from 'node:module';
export const require = createRequire(import.meta.url);
export const L = require('../dist/lookup.js');
export const T = require('../dist/lookup-tools.js');
export const S = require('../dist/signals.js');
export const at = new Date().toISOString();
export const day = at.slice(0, 10);
export const co = (extra = {}) => ({ query: 'Velvet Orbit', name: 'Velvet Orbit', domain: 'velvet-orbit.test', facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] }, ...extra });
export const fact = (field, value, extra = {}) => ({ field, value, source: 'Company website', url: 'https://velvet-orbit.test/news', fetched_at: at, ...extra });
export const page = (kind, title, description = '', extra = {}) => ({ kind, title, description, blocks: [], dates: [], url: `https://velvet-orbit.test/${kind}`, fetched_at: at, ...extra });
export const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
export async function network(fn, work) {
  const oldFetch = globalThis.fetch, oldDns = globalThis.__HELIX_DNS__;
  globalThis.__HELIX_DNS__ = async () => [{ address: '93.184.216.34' }];
  globalThis.fetch = fn;
  try { return await work(); } finally { globalThis.fetch = oldFetch; globalThis.__HELIX_DNS__ = oldDns; }
}
