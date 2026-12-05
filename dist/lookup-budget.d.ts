export declare const remainingLookupMs: (cap: number) => number;
export declare function runWithinLookupBudget<T>(ms: number, work: () => Promise<T>, fallback: () => T): Promise<T>;
//# sourceMappingURL=lookup-budget.d.ts.map