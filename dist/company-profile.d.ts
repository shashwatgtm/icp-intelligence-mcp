import { crawlPublicWebsite } from './public-website.ts';
import type { VerticalId } from './verticals.ts';
type PublicWebsite = Awaited<ReturnType<typeof crawlPublicWebsite>>;
type Crawl = (domain: string, options: {
    focus: 'icp';
}) => Promise<PublicWebsite>;
type Missing = 'MISSING';
type Source = {
    source_url: string;
    fetched_at: string;
};
type Fact = Source & {
    value: string;
};
type TaxonomyFact = Fact & {
    id?: VerticalId;
    evidence: string;
};
type Pricing = Fact & {
    available: boolean;
};
type HiringSignal = Fact & {
    function: string;
};
type Facts<T extends Fact = Fact> = T[] | Missing;
export interface CompanyProfile {
    domain: string;
    pages: Source[];
    sells: Facts;
    segments: Facts;
    industries: Facts;
    regions: Facts;
    customers: Facts;
    partners: Facts;
    public_pricing: Pricing | Missing;
    hiring_signals: Facts<HiringSignal>;
    helix_verticals: Facts<TaxonomyFact>;
    helix_regions: Facts<TaxonomyFact>;
}
export declare const LOOKUP_DOMAIN_INPUT: {
    readonly type: "string";
    readonly format: "hostname";
    readonly maxLength: 253;
    readonly description: "Public company domain only, such as example.com. Provide the domain without a path or credentials.";
};
export declare const SELLER_DOMAIN_INPUT: {
    description: string;
    type: "string";
    format: "hostname";
    maxLength: 253;
};
export declare function extractCompanyProfile(website: PublicWebsite): CompanyProfile;
export declare function lookupCompanyProfiles(input: {
    domain: string;
    compare_domain?: string;
}, crawl?: Crawl): Promise<{
    profiles: CompanyProfile[];
}>;
export declare function formatCompanyProfiles(profiles: CompanyProfile[]): string;
export declare function companyProfileContext(tool: string, profile: CompanyProfile): string;
export {};
//# sourceMappingURL=company-profile.d.ts.map