export type TimeWindow = {
    from: string;
    to: string;
    label: string;
    explicit: boolean;
    origin: 'time_window input' | "seller's text" | 'default 90 days';
};
export declare function parseTimeWindow(text: string, now?: Date): Pick<TimeWindow, 'from' | 'to' | 'label'> | undefined;
export declare function sellerTimeWindow(explicit: unknown, text: string, now?: Date): TimeWindow;
//# sourceMappingURL=time-window.d.ts.map