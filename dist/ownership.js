"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setOwnership = setOwnership;
exports.observeOwnership = observeOwnership;
exports.ownershipNotice = ownershipNotice;
const lookup_ts_1 = require("./lookup.js");
function setOwnership(c, ownership) {
    if (ownership.parent && (0, lookup_ts_1.namesPerson)(ownership.parent))
        return;
    if (c.ownership?.parent && !ownership.parent)
        return;
    if (c.ownership && ['acquired', 'merged'].includes(c.ownership.status) && ownership.status === 'subsidiary')
        return;
    if (c.ownership?.date && !ownership.date && c.ownership.parent === ownership.parent)
        ownership.date = c.ownership.date;
    c.ownership = { ...ownership, parentListing: ownership.parentListing || c.ownership?.parentListing };
}
function observeOwnership(c, text, ref) {
    const parent = text.match(/\b(?:[Pp]art of|[Ss]ubsidiary of|[Aa]cquired by|[Mm]erged (?:with|into))\s+([A-Z][\w&'-]*(?:\s+[A-Z][\w&'-]*){0,5})/)?.[1]
        || text.match(/\b[Aa]\s+([A-Z][\w&'-]*(?:\s+[A-Z][\w&'-]*){0,5})\s+[Cc]ompany\b/)?.[1];
    if (!parent || (0, lookup_ts_1.namesPerson)(text))
        return;
    setOwnership(c, { parent, status: /acquired by/i.test(text) ? 'acquired' : /merged (?:with|into)/i.test(text) ? 'merged' : 'subsidiary', date: (0, lookup_ts_1.statedEventDate)(text), fact: { field: 'ownership', value: text.slice(0, 500), ...ref } });
}
function ownershipNotice(c) {
    const o = c.ownership;
    if (!o)
        return '';
    return `**${(0, lookup_ts_1.e)(c.name || c.domain || c.query)}: ${o.status}${o.parent ? ` ${o.status === 'acquired' ? 'by' : o.status === 'merged' ? 'into' : 'of'} ${(0, lookup_ts_1.e)(o.parent)}` : '; acquirer not verified'}; ${o.date ? `date ${o.date}` : 'date not found'}.** ${(0, lookup_ts_1.e)(o.fact.value)} (${(0, lookup_ts_1.cite)(o.fact)}). No independent stage or funding points. ${o.parent ? `Qualify this account as a unit inside ${(0, lookup_ts_1.e)(o.parent)} and confirm the parent budget and contracting entity.` : 'Confirm the parent and completion of the transaction before qualifying this account as independent.'}\n`;
}
//# sourceMappingURL=ownership.js.map