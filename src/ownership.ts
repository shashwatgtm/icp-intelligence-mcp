import type { Company, Fact } from './lookup.ts';
import { cite, e, namesPerson, statedEventDate } from './lookup.ts';

export type Ownership = { status: 'acquired' | 'merged' | 'subsidiary' | 'ownership review required'; parent?: string; date?: string; fact: Fact; parentListing?: Fact };
export function setOwnership(c: Company, ownership: Ownership): void {
  if (ownership.parent && namesPerson(ownership.parent)) return;
  if (c.ownership?.parent && !ownership.parent) return;
  if (c.ownership && ['acquired', 'merged'].includes(c.ownership.status) && ownership.status === 'subsidiary') return;
  if (c.ownership?.date && !ownership.date && c.ownership.parent === ownership.parent) ownership.date = c.ownership.date;
  c.ownership = { ...ownership, parentListing: ownership.parentListing || c.ownership?.parentListing };
}
export function observeOwnership(c: Company, text: string, ref: Omit<Fact, 'field' | 'value'>): void {
  const parent = text.match(/\b(?:[Pp]art of|[Ss]ubsidiary of|[Aa]cquired by|[Mm]erged (?:with|into))\s+([A-Z][\w&'-]*(?:\s+[A-Z][\w&'-]*){0,5})/)?.[1]
    || text.match(/\b[Aa]\s+([A-Z][\w&'-]*(?:\s+[A-Z][\w&'-]*){0,5})\s+[Cc]ompany\b/)?.[1];
  if (!parent || namesPerson(text)) return;
  setOwnership(c, { parent, status: /acquired by/i.test(text) ? 'acquired' : /merged (?:with|into)/i.test(text) ? 'merged' : 'subsidiary', date: statedEventDate(text), fact: { field: 'ownership', value: text.slice(0, 500), ...ref } });
}
export function ownershipNotice(c: Company): string {
  const o = c.ownership; if (!o) return '';
  return `**${e(c.name || c.domain || c.query)}: ${o.status}${o.parent ? ` ${o.status === 'acquired' ? 'by' : o.status === 'merged' ? 'into' : 'of'} ${e(o.parent)}` : '; acquirer not verified'}; ${o.date ? `date ${o.date}` : 'date not found'}.** ${e(o.fact.value)} (${cite(o.fact)}). No independent stage or funding points. ${o.parent ? `Qualify this account as a unit inside ${e(o.parent)} and confirm the parent budget and contracting entity.` : 'Confirm the parent and completion of the transaction before qualifying this account as independent.'}\n`;
}
