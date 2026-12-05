import type { Company } from './lookup.ts';
export declare function withinBudget<T>(work: Promise<T>, ms: number, fallback: T): Promise<T>;
export declare function compareLookalikeEvidence(a: Company, b: Company): {
    strong: boolean;
    score: number;
    reasons: string[];
    why: string;
};
type PeerRow = {
    company: Company;
    reasons: string[];
    score: number;
    url: string;
};
export declare function evidencePeers(reference: Company, deadline: number, locations: string[], locationIds: (s: string) => string[]): Promise<{
    rows: PeerRow[];
    dropped: string[];
}>;
export {};
//# sourceMappingURL=lookalike-evidence.d.ts.map