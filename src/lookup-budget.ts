import { AsyncLocalStorage } from 'node:async_hooks';

const deadlines = new AsyncLocalStorage<number>();
export const remainingLookupMs = (cap: number): number => Math.max(0, Math.min(cap, (deadlines.getStore() ?? Infinity) - Date.now()));

// Nested sources inherit the earlier deadline. The timer also bounds misbehaving
// transports that ignore AbortSignal; subsequent requests cannot start after it.
export async function runWithinLookupBudget<T>(ms: number, work: () => Promise<T>, fallback: () => T): Promise<T> {
  const left = remainingLookupMs(ms);
  if (left <= 0) return fallback();
  return deadlines.run(Date.now() + left, async () => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([work(), new Promise<T>(resolve => { timer = setTimeout(() => resolve(fallback()), left); })]);
    } finally { if (timer) clearTimeout(timer); }
  });
}
