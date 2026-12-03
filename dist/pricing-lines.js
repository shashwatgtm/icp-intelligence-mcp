"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PRICED_TOOLS = void 0;
exports.pricingLines = pricingLines;
// Ported 25 Nov 2026 from impact-mcp/src/pricing-lines.ts (buyer fault fix, register C99): the owner's 13 Nov rule, this server's tools.
// Owner decision (13 Nov 2026): "Business model: not stated. Tell us how you charge and the plan will adjust." and
// "Any priced offer below requires a written quote and buyer agreement." print only in tools whose answer carries a price,
// a priced offer or a commercial plan. Every other tool keeps the sector line and drops these two lines.
// No ICP Intelligence tool answers with a price, a priced offer or a commercial plan, so every tool drops both lines.
exports.PRICED_TOOLS = new Set([]);
function pricingLines(tool, text) {
    if (exports.PRICED_TOOLS.has(tool))
        return text;
    return text
        .replace(/\n\nAny priced offer below requires a written quote and buyer agreement\./g, '')
        .replace(/^Any priced offer below requires a written quote and buyer agreement\.\n?/gm, '')
        .replace(/^\*Business model: not stated\. Tell us how you charge and the plan will adjust\.\*\n?/gm, '')
        .replace(/ Business model: not stated\. Tell us how you charge and the plan will adjust\./g, '')
        .replace(/^Business model: not stated\. Tell us how you charge and the plan will adjust\.\n?/gm, '');
}
//# sourceMappingURL=pricing-lines.js.map