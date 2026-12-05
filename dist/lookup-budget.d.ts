export declare const remainingLookupMs: (cap: number) => number;
export declare const lookupSignal: () => AbortSignal | undefined;
export declare function memoLookup<T>(key: string, work: () => Promise<T>): Promise<T>;
export declare function runWithinLookupBudget<T>(ms: number, work: () => Promise<T>, fallback: () => T): Promise<T>;
//# sourceMappingURL=lookup-budget.d.ts.map