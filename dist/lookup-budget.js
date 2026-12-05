"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remainingLookupMs = void 0;
exports.runWithinLookupBudget = runWithinLookupBudget;
const node_async_hooks_1 = require("node:async_hooks");
const deadlines = new node_async_hooks_1.AsyncLocalStorage();
const remainingLookupMs = (cap) => Math.max(0, Math.min(cap, (deadlines.getStore() ?? Infinity) - Date.now()));
exports.remainingLookupMs = remainingLookupMs;
// Nested sources inherit the earlier deadline. The timer also bounds misbehaving
// transports that ignore AbortSignal; subsequent requests cannot start after it.
async function runWithinLookupBudget(ms, work, fallback) {
    const left = (0, exports.remainingLookupMs)(ms);
    if (left <= 0)
        return fallback();
    return deadlines.run(Date.now() + left, async () => {
        let timer;
        try {
            return await Promise.race([work(), new Promise(resolve => { timer = setTimeout(() => resolve(fallback()), left); })]);
        }
        finally {
            if (timer)
                clearTimeout(timer);
        }
    });
}
//# sourceMappingURL=lookup-budget.js.map