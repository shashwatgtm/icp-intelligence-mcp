export type PurchaseRoles = {
    economic: string;
    champion: string;
    technical: string;
    user: string;
    blocker: string;
    teams: string[];
};
export declare const safeBuyerRole: (s?: string) => string | undefined;
export declare function buyerRolesFor(product: string, statedRole?: string | undefined): PurchaseRoles;
//# sourceMappingURL=buyer-roles.d.ts.map