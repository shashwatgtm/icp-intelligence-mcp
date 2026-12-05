import type { Company, Fact } from './lookup.ts';
export declare function employeeFacts(c: Company): Fact[];
export declare function structuredFundingStage(text: string): string | undefined;
export declare function fundingFacts(c: Company): NonNullable<Company['fundingRounds']>;
//# sourceMappingURL=reused-facts.d.ts.map