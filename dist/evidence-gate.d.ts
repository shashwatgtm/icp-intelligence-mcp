import type { Company, Fact } from './lookup.ts';
import { type TimeWindow } from './time-window.ts';
export declare const CLAIM_FACTS: {
    readonly business: readonly ["homepage description", "pricing page", "Wikidata instance", "industry record"];
    readonly product: readonly ["homepage description", "pricing page", "Wikidata instance", "industry record"];
    readonly industry: readonly ["homepage description", "pricing page", "Wikidata instance", "industry record"];
    readonly customer: readonly ["homepage description", "pricing page", "customer statement", "industry record"];
    readonly pricing: readonly ["homepage description", "pricing page"];
    readonly stage: readonly ["dated funding round"];
    readonly listing: readonly ["exchange record"];
    readonly hiring: readonly ["dated job postings"];
    readonly region: readonly ["registered country"];
    readonly employees: readonly ["employee count", "company employee statement", "dated Wikidata headcount", "dated Wikipedia headcount"];
    readonly founded: readonly ["founding date"];
    readonly technology: readonly ["observed technology", "explicit condition"];
    readonly initiative: readonly ["dated event", "dated job postings"];
    readonly trigger: readonly ["dated event", "dated job postings"];
    readonly role: readonly ["seller buyer function", "seller role"];
    readonly supplied: readonly ["seller supplied score"];
    readonly other: readonly ["explicit condition"];
};
export type ClaimKind = keyof typeof CLAIM_FACTS;
export type FactKind = typeof CLAIM_FACTS[ClaimKind][number];
export declare function factKind(f: Fact): FactKind | undefined;
export declare function evidenceGate(claim: ClaimKind, facts: Fact[], supports?: (f: Fact) => boolean): {
    verified: boolean;
    evidence: Fact[];
    reason: string;
};
export declare function claimFor(criterion: string, values?: string[]): ClaimKind;
export type SellerScope = TimeWindow & {
    product: string;
    role?: string;
    text: string;
    identityLocations: string[];
};
export declare function sellerScope(input: unknown, now?: Date): SellerScope;
export declare const currentScope: () => SellerScope;
export declare const withSellerScope: <T>(input: unknown, work: () => T) => T;
export declare const insideWindow: (d: string, scope?: SellerScope) => boolean;
export declare const windowLabel: () => string;
export declare function verifiedHeadline(cells: {
    weight: number;
    points?: number;
    missing?: string;
    verified?: boolean;
}[], criteria: {
    importance?: string;
}[]): {
    enough: boolean;
    got: number;
    max: number;
    coverage: string;
    text: string;
};
export declare function companyDescriptions(c: Company): Fact[];
export declare function peerGate(seed: Company, peer: Company): {
    verified: boolean;
    facts: Fact[];
    shared: string;
    reason: string;
};
export declare function suppliedScore(value: unknown, label: string): number | undefined;
//# sourceMappingURL=evidence-gate.d.ts.map