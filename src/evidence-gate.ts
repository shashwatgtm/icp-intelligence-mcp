import { AsyncLocalStorage } from 'node:async_hooks';
import type { Company, Fact } from './lookup.ts';

// The single claim-to-fact contract. Source labels alone never establish relevance.
export const CLAIM_FACTS = {
  business: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
  product: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
  industry: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
  customer: ['homepage description', 'pricing page', 'customer statement'],
  pricing: ['homepage description', 'pricing page'],
  stage: ['dated funding round'],
  listing: ['exchange record'],
  hiring: ['dated job postings'],
  region: ['registered country'],
  employees: ['employee count'],
  founded: ['founding date'],
  technology: ['observed technology', 'explicit condition'],
  initiative: ['dated event'],
  trigger: ['dated event', 'dated job postings'],
  role: ['seller buyer function', 'seller role'],
  supplied: ['seller supplied score'],
  other: ['explicit condition'],
} as const;
export type ClaimKind = keyof typeof CLAIM_FACTS;
export type FactKind = typeof CLAIM_FACTS[ClaimKind][number];
export function factKind(f: Fact): FactKind | undefined {
  if (f.kind) return f.kind;
  const n = f.field.toLowerCase();
  if (n === 'homepage') return 'homepage description';
  if (/pricing page|^pricing$|billing model/.test(n)) return 'pricing page';
  if (n === 'instance of') return 'Wikidata instance';
  if (/^industry$|sec industry code|infobox industry/.test(n)) return 'industry record';
  if (/customer industr|industries served/.test(n)) return 'customer statement';
  if (/stock exchange|^listing|regulated market|traded_as/.test(n)) return 'exchange record';
  if (/funding stage|funding round/.test(n) && f.event_date) return 'dated funding round';
  if (/^country$|^headquarters$|registered country/.test(n) && /Wikidata|GLEIF|register|Companies House|SEC/i.test(f.source)) return 'registered country';
  if (/^employees/.test(n)) return 'employee count';
  if (n === 'founded') return 'founding date';
  if (/technology|job board in use/.test(n)) return 'observed technology';
  if (/stated company condition/.test(n)) return 'explicit condition';
  if (/open roles|hiring/.test(n) && f.event_date && /job board/i.test(f.source)) return 'dated job postings';
  if (f.event_date && f.source !== 'Company sitemap') return 'dated event';
  return undefined;
}
export function evidenceGate(claim: ClaimKind, facts: Fact[], supports: (f: Fact) => boolean = () => true) {
  const accepted: readonly string[] = CLAIM_FACTS[claim];
  const evidence = facts.filter(f => accepted.includes(factKind(f) || '') && !!f.value.trim() && supports(f));
  return { verified: evidence.length > 0, evidence, reason: `no evidence: missing ${accepted.join(' or ')} supporting this ${claim} claim${claim === 'stage' ? ' (the round needs its own date)' : ''}` };
}
export function claimFor(criterion: string, values: string[] = []): ClaimKind {
  const n = criterion.toLowerCase();
  if (/\b(?:investment|initiative|readiness|partnership|adoption)\b/.test(n)) return 'initiative';
  if (/listed|listing|public|ipo|exchange/.test(n) || values.some(v => /(?:listed|public) company/i.test(v))) return 'listing';
  if (/customer industr|industries served|who .*sell|their customers|its customers/.test(n)) return 'customer';
  if (/pricing|billing|moneti[sz]|usage.based|credit.based/.test(n)) return 'pricing';
  if (/business model|company type|type of (?:company|business)/.test(n)) return 'business';
  if (/product type|product model|what .*sell|what .*make/.test(n)) return 'product';
  if (/industry|industries|vertical|sector|segment|categor|niche/.test(n)) return 'industry';
  if (/fund|series|stage|raised|investor|valuation|maturity|vc.backed|venture/.test(n)) return 'stage';
  if (/hiring|hires? |open roles|positions|recruit|job |team growth|headcount growth|momentum|scaling/.test(n)) return 'hiring';
  if (/region|countr|geo|location|headquarter|\bhq\b|based|market|footprint/.test(n)) return 'region';
  if (/size|employee|headcount|staff|people/.test(n)) return 'employees';
  if (/founded|age|years? old|inception/.test(n)) return 'founded';
  if (/invest|spend|budget|commit|adopt|initiativ|deploy|partner|capacity|readiness/.test(n)) return 'initiative';
  if (/tech|stack|using|uses|crm|erp/.test(n)) return 'technology';
  return 'other';
}

export type SellerScope = { from: string; to: string; label: string; explicit: boolean; product: string; role?: string; text: string };
const scopes = new AsyncLocalStorage<SellerScope>();
const strings = (v: unknown): string[] => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];
export function sellerScope(input: unknown, now = new Date()): SellerScope {
  const a = (input || {}) as Record<string, unknown>, text = strings(input).join(' '), to = now.toISOString().slice(0, 10);
  let from = new Date(now.getTime() - 90 * 86400000).toISOString().slice(0, 10), label = 'default 90 days', explicit = false;
  const ago = text.match(/\b(?:last|past|previous)\s+(\d+)\s+(days?|weeks?|months?|years?)\b/i);
  const year = text.match(/\bin\s+(20\d{2})\b/i), since = text.match(/\bsince\s+([a-z]+)(?:\s+(20\d{2}))?\b/i);
  let end = to;
  if (ago) { const d = new Date(now); const n = Number(ago[1]); if (/month/i.test(ago[2])) d.setUTCMonth(d.getUTCMonth() - n); else if (/year/i.test(ago[2])) d.setUTCFullYear(d.getUTCFullYear() - n); else d.setUTCDate(d.getUTCDate() - n * (/week/i.test(ago[2]) ? 7 : 1)); from = d.toISOString().slice(0, 10); label = ago[0]; explicit = true; }
  else if (/\bthis year\b/i.test(text)) { from = `${now.getUTCFullYear()}-01-01`; label = 'this year'; explicit = true; }
  else if (since && ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].includes(since[1].slice(0,3).toLowerCase())) { const mo = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(since[1].slice(0,3).toLowerCase()); from = new Date(Date.UTC(Number(since[2] || now.getUTCFullYear()), mo, 1)).toISOString().slice(0,10); label = since[0]; explicit = true; }
  else if (year) { from = `${year[1]}-01-01`; end = `${year[1]}-12-31` < to ? `${year[1]}-12-31` : to; label = year[0]; explicit = true; }
  return { from, to: end, label, explicit, product: [a.product_category, a.product_description, a.product].filter(x => typeof x === 'string').join(' '), role: typeof a.typical_champion === 'string' ? a.typical_champion : text.match(/(?:first contact|buyer role|champion|buyer)\s*[:=]\s*([^.;,]+)/i)?.[1]?.trim(), text };
}
export const currentScope = () => scopes.getStore() || sellerScope({});
export const withSellerScope = <T>(input: unknown, work: () => T): T => scopes.run(sellerScope(input), work);
export const insideWindow = (d: string, scope = currentScope()) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= scope.from && d <= scope.to;
export const windowLabel = () => `${currentScope().label} (${currentScope().from} to ${currentScope().to})`;

export function verifiedHeadline(cells: { weight: number; points?: number; missing?: string; verified?: boolean }[], criteria: { importance?: string }[]) {
  const filled = cells.filter(x => x.verified && !x.missing), critical = cells.filter((_, i) => criteria[i]?.importance !== 'nice_to_have');
  const enough = filled.length > 0 && (!critical.length || critical.filter(x => x.verified && !x.missing).length * 2 >= critical.length);
  const got = filled.reduce((n, x) => n + (x.points || 0), 0), max = cells.reduce((n, x) => n + x.weight, 0);
  const coverage = `${filled.length} of ${cells.length} criteria verified`;
  return { enough, got, max, coverage, text: enough ? `Score: ${got} of ${max}; ${coverage}` : `not scored: too few verified criteria; ${coverage}` };
}

export function companyDescriptions(c: Company): Fact[] {
  return [...c.facts.filter(f => ['industry', 'instance of', 'infobox industry', 'SEC industry code'].includes(f.field)), ...c.pages.filter(p => ['home','pricing'].includes(p.kind)).map(p => ({ field: p.kind === 'home' ? 'homepage' : 'pricing page', value: [p.title,p.description,...(p.kind === 'pricing' ? p.blocks : [])].join('. '), source: 'Company website', url: p.url, fetched_at: p.fetched_at }))];
}
const industryWords = ['software', 'dental', 'healthcare', 'logistics', 'banking', 'insurance', 'manufacturing', 'retail', 'telecom', 'education', 'restaurant', 'hospitality', 'energy', 'construction'];
export function peerGate(seed: Company, peer: Company) {
  const a = companyDescriptions(seed), b = companyDescriptions(peer);
  const read = (fs: Fact[]) => { const text = fs.map(f => f.value).join(' ').toLowerCase(); const vendor = /\b(?:software|services|platform|tools|solutions)\b[^.;]{0,60}\b(?:for|serving|to)\b/.test(text); const industry = industryWords.filter(w => new RegExp(`\\b${w}\\b`).test(text)); const customers = text.match(/\b(?:for|serving|sells? to)\s+([^.;]+)/)?.[1] || ''; return { text, vendor, industry: vendor ? industry.filter(w => w === 'software') : industry, customers: industryWords.filter(w => customers.includes(w)), side: /\bb2c\b|consumers?|individuals|households|families|patients/.test(customers || text) ? 'consumer' : /\bb2b\b|businesses|enterprises|companies|clinics|operators|teams/.test(text) ? 'business' : '' }; };
  const x = read(a), y = read(b);
  const shared = x.industry.filter(w => y.industry.includes(w));
  const pass = evidenceGate('industry', a).verified && evidenceGate('industry', b).verified && !!x.side && x.side === y.side && shared.length > 0 && (!x.customers.length || x.customers.every(w => y.customers.includes(w))) && !(y.vendor && !x.vendor);
  return { verified: pass, facts: pass ? [...a, ...b] : [], shared: pass ? `${x.side} buyers; industry ${shared.join(', ')}${x.customers.length ? `; customer industry ${x.customers.join(', ')}` : ''}` : '', reason: 'no evidence: shared buyer side, customer industry and membership of the seed industry are required; vendors to that industry are not peers' };
}

export function suppliedScore(value: unknown, label: string): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100) return undefined;
  const gate = evidenceGate('supplied', [{ field: label, kind: 'seller supplied score', value: String(value), source: 'Seller input', url: '', fetched_at: new Date().toISOString() }]);
  return gate.verified ? value : undefined;
}
