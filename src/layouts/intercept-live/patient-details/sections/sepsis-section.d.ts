import * as React from "react";
type SepsisState = "candidate" | "tracking" | "rejected" | "excluded";
type SepsisCriterion = {
    id: string;
    label: string;
    status: "met" | "not-met" | "missing";
    value?: string;
    at?: string;
    source?: string;
    stale?: boolean;
    missingLabel?: string;
};
type SepsisElement = {
    id: string;
    label: string;
    status: "done" | "due" | "declined" | "elapsed";
    doneAt?: string;
    detail?: string;
    dueAt: string;
    addressed?: {
        at: string;
        by: string;
        rationale?: string;
    };
};
type SepsisBundleElement = SepsisElement & {
    window: "3h" | "6h";
};
type SepsisCase = {
    state: SepsisState;
    agent: string;
    flaggedAt: string;
    timeZero: string;
    timeZeroBasis?: string;
    sirs: SepsisCriterion[];
    organDysfunction: SepsisCriterion[];
    bundle: SepsisBundleElement[];
    hospitalProtocol?: {
        name: string;
        elements: SepsisElement[];
    };
    decision?: {
        at: string;
        by: string;
        reason?: string;
        exclusion?: string;
        note?: string;
    };
};
type SepsisAction = {
    type: "validate";
} | {
    type: "reject";
    reason: string;
    exclusion?: string;
    note: string;
} | {
    type: "decline-element";
    elementId: string;
    rationale: string;
};
type SepsisSectionProps = {
    sepsis: SepsisCase;
    role?: "intensivist" | "app" | "rn";
    onAction?: (action: SepsisAction) => void;
    onOpenVirtualSepsis?: () => void;
};
declare function SepsisSection({ sepsis, role, onAction, onOpenVirtualSepsis }: SepsisSectionProps): React.JSX.Element;
export { SepsisSection, type SepsisAction, type SepsisBundleElement, type SepsisCase, type SepsisCriterion, type SepsisElement, type SepsisSectionProps, type SepsisState, };
