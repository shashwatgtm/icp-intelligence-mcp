"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseTimeWindow = parseTimeWindow;
exports.sellerTimeWindow = sellerTimeWindow;
const day = (d) => d.toISOString().slice(0, 10);
const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
function monthsBefore(now, n) {
    const d = new Date(now), wanted = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() - n);
    d.setUTCDate(Math.min(wanted, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
    return d;
}
function parseTimeWindow(text, now = new Date()) {
    const to = day(now), year = now.getUTCFullYear();
    let m = text.match(/\bin\s+H([12])\s+(20\d{2})\b/i);
    if (m) {
        const end = `${m[2]}-${m[1] === '1' ? '06-30' : '12-31'}`;
        return { from: `${m[2]}-${m[1] === '1' ? '01-01' : '07-01'}`, to: end < to ? end : to, label: m[0] };
    }
    m = text.match(/\b(?:since the start of the year|year to date|this year)\b/i);
    if (m)
        return { from: `${year}-01-01`, to, label: m[0] };
    m = text.match(/\bsince\s+([a-z]+)(?:\s+(20\d{2}))?\b/i);
    if (m && monthNames.includes(m[1].slice(0, 3).toLowerCase()))
        return { from: day(new Date(Date.UTC(Number(m[2] || year), monthNames.indexOf(m[1].slice(0, 3).toLowerCase()), 1))), to, label: m[0] };
    m = text.match(/\b(?:past|last|previous)\s+(?:year|quarter)\b/i);
    if (m)
        return { from: day(monthsBefore(now, /quarter/i.test(m[0]) ? 3 : 12)), to, label: m[0] };
    const words = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
    m = text.match(/\b(?:(?:last|past|previous)\s+)?(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(days?|weeks?|months?|years?)\b/i);
    if (m) {
        const n = Number(m[1]) || words[m[1].toLowerCase()];
        if (n > 0 && n <= 1200) {
            const from = /months?|years?/i.test(m[2]) ? monthsBefore(now, n * (/year/i.test(m[2]) ? 12 : 1)) : new Date(now.getTime() - n * (/week/i.test(m[2]) ? 7 : 1) * 86400000);
            return { from: day(from), to, label: m[0] };
        }
    }
    m = text.match(/\bin\s+(20\d{2})\b/i);
    if (m)
        return { from: `${m[1]}-01-01`, to: `${m[1]}-12-31` < to ? `${m[1]}-12-31` : to, label: m[0] };
}
function sellerTimeWindow(explicit, text, now = new Date()) {
    const typed = typeof explicit === 'string' && explicit.trim() ? parseTimeWindow(explicit, now) : undefined;
    if (typed)
        return { ...typed, explicit: true, origin: 'time_window input' };
    const inferred = parseTimeWindow(text, now);
    if (inferred)
        return { ...inferred, explicit: true, origin: "seller's text" };
    return { from: day(new Date(now.getTime() - 90 * 86400000)), to: day(now), label: typeof explicit === 'string' && explicit.trim() ? 'unrecognized time_window; default 90 days' : 'default 90 days', explicit: false, origin: 'default 90 days' };
}
//# sourceMappingURL=time-window.js.map