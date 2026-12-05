"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lookupSignal = exports.remainingLookupMs = void 0;
exports.memoLookup = memoLookup;
exports.runWithinLookupBudget = runWithinLookupBudget;
const node_async_hooks_1 = require("node:async_hooks");
const deadlines = new node_async_hooks_1.AsyncLocalStorage();
const remainingLookupMs = (cap) => {
    const scope = deadlines.getStore();
    return scope?.controller.signal.aborted ? 0 : Math.max(0, Math.min(cap, (scope?.deadline ?? Infinity) - Date.now()));
};
exports.remainingLookupMs = remainingLookupMs;
const lookupSignal = () => deadlines.getStore()?.controller.signal;
exports.lookupSignal = lookupSignal;
function memoLookup(key, work) {
    const memo = deadlines.getStore()?.memo;
    if (!memo)
        return work();
    const old = memo.get(key);
    if (old)
        return old;
    const pending = work();
    memo.set(key, pending);
    return pending;
}
// Arm the deadline before work starts. Completion, timeout and ancestor expiry
// all cancel descendants, including fetches whose caller stopped waiting early.
async function runWithinLookupBudget(ms, work, fallback) {
    const parent = deadlines.getStore(), left = (0, exports.remainingLookupMs)(ms);
    if (left <= 0)
        return fallback();
    const scope = { deadline: Date.now() + left, controller: new AbortController(), children: new Set(), stop: () => { }, memo: parent?.memo || new Map() };
    const cancel = () => { scope.controller.abort(); for (const child of scope.children)
        child.stop(); };
    let timer, stopped = false;
    const expired = new Promise(resolve => {
        scope.stop = () => { if (stopped)
            return; stopped = true; cancel(); resolve(fallback()); };
        timer = setTimeout(scope.stop, left);
    });
    parent?.children.add(scope);
    try {
        return await deadlines.run(scope, () => Promise.race([Promise.resolve().then(work), expired]));
    }
    finally {
        if (timer)
            clearTimeout(timer);
        cancel();
        parent?.children.delete(scope);
    }
}
//# sourceMappingURL=lookup-budget.js.map