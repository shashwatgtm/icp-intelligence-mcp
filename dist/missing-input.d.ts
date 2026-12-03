type InputSchema = {
    type?: string;
    required?: readonly string[];
    properties?: Record<string, InputSchema>;
    items?: InputSchema;
    minItems?: number;
};
export declare function isMissing(value: unknown): boolean;
export declare function missingInput(path: string, instruction?: string): string;
export declare function requiredInputMessages(value: unknown, schema: InputSchema, path?: string): string[];
export declare function isScoringValue(value: unknown): boolean;
export declare function missingScoringInputs(criteria: unknown): string[];
export {};
//# sourceMappingURL=missing-input.d.ts.map