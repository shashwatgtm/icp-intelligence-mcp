import type { Company, Fact } from './lookup.ts';
export type CompanyStatus = {
    status: string;
    fact: Fact;
};
export declare function companyStatus(c: Company): CompanyStatus | undefined;
//# sourceMappingURL=company-status.d.ts.map