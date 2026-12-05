import type { Company, Fact } from './lookup.ts';
export type Ownership = {
    status: 'acquired' | 'merged' | 'subsidiary' | 'ownership review required';
    parent?: string;
    date?: string;
    fact: Fact;
    parentListing?: Fact;
};
export declare function setOwnership(c: Company, ownership: Ownership): void;
export declare function infoboxOwner(raw: string, field: string): {
    parent: string;
    date?: string;
    corporate: boolean;
    status: Ownership['status'];
} | undefined;
export declare function observeOwnership(c: Company, text: string, ref: Omit<Fact, 'field' | 'value'>): void;
export declare function ownershipNotice(c: Company): string;
//# sourceMappingURL=ownership.d.ts.map