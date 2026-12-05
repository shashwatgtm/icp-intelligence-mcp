import type { Company, Fact } from './lookup.ts';
export type ReadEvent = {
    kind: string;
    points: number;
    proof?: string;
    sentence?: string;
};
export declare function eventEvidence(c: Company, raw: string, filingSupport?: boolean): ReadEvent;
export declare function readEvent(c: Company, f: Fact, date: string): ReadEvent;
//# sourceMappingURL=event-reader.d.ts.map