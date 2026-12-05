import { AsyncLocalStorage } from 'node:async_hooks';

type Budget = { deadline: number; controller: AbortController; children: Set<Budget>; stop: () => void; memo: Map<string, Promise<unknown>> };
const deadlines = new AsyncLocalStorage<Budget>();
export const remainingLookupMs = (cap: number): number => {
  const scope = deadlines.getStore();
  return scope?.controller.signal.aborted ? 0 : Math.max(0, Math.min(cap, (scope?.deadline ?? Infinity) - Date.now()));
};
export const lookupSignal = (): AbortSignal | undefined => deadlines.getStore()?.controller.signal;
export function memoLookup<T>(key: string, work: () => Promise<T>): Promise<T> {
  const memo = deadlines.getStore()?.memo;
  if (!memo) return work();
  const old = memo.get(key); if (old) return old as Promise<T>;
  const pending = work(); memo.set(key, pending); return pending;
}

// Arm the deadline before work starts. Completion, timeout and ancestor expiry
// all cancel descendants, including fetches whose caller stopped waiting early.
export async function runWithinLookupBudget<T>(ms: number, work: () => Promise<T>, fallback: () => T): Promise<T> {
  const parent = deadlines.getStore(), left = remainingLookupMs(ms);
  if (left <= 0) return fallback();
  const scope: Budget = { deadline: Date.now() + left, controller: new AbortController(), children: new Set(), stop: () => {}, memo: parent?.memo || new Map() };
  const cancel = () => { scope.controller.abort(); for (const child of scope.children) child.stop(); };
  let timer: ReturnType<typeof setTimeout> | undefined, stopped = false;
  const expired = new Promise<T>(resolve => {
    scope.stop = () => { if (stopped) return; stopped = true; cancel(); resolve(fallback()); };
    timer = setTimeout(scope.stop, left);
  });
  parent?.children.add(scope);
  try { return await deadlines.run(scope, () => Promise.race([Promise.resolve().then(work), expired])); }
  finally { if (timer) clearTimeout(timer); cancel(); parent?.children.delete(scope); }
}
