import * as React from "react";
type HandoffMedication = {
    name: string;
    change: "new" | "changed" | "stopped" | "same";
    dose: string;
    detail?: string;
};
type PrimaryCareHandoff = {
    to: {
        clinic: string;
        clinician?: string;
        place?: string;
    };
    delivery: string;
    deliveryPreview?: boolean;
    stay: {
        hospital: string;
        unit?: string;
        from: string;
        to: string;
    };
    summary: string[];
    medications: HandoffMedication[];
    weights: {
        discharge: string;
        instructions: string[];
    };
    followUp: string[];
    contacts?: {
        label: string;
        value: string;
    }[];
    author: string;
    sent?: {
        at: string;
        by: string;
    };
    receivedAt?: string;
};
type ReadmissionRisk = {
    level: "low" | "medium" | "high";
    factors: {
        label: string;
        detail?: string;
    }[];
    source: string;
    action?: string;
};
type FollowUpTask = {
    id: string;
    kind: "call" | "visit";
    title: string;
    who: string;
    dueAt: string;
    status: "scheduled" | "done" | "overdue";
    tracked?: string;
    opens?: {
        label: string;
        page: string;
    };
    done?: {
        at: string;
        result: string;
    };
};
type CareReturn = {
    at: string;
    where: string;
    after: string;
    matchedOn: string[];
    findings: string[];
    outcome?: {
        type: "avoided" | "readmitted";
        detail: string;
    };
};
type CareTransition = {
    source: string;
    handoff: PrimaryCareHandoff;
    risk?: ReadmissionRisk;
    followUps: FollowUpTask[];
    return?: CareReturn;
};
type TransitionDecision = {
    type: "send-handoff";
};
declare function TransitionSection({ transition, patientName, onDecision, headingLevel, className, }: {
    transition: CareTransition;
    patientName: string;
    onDecision?: (decision: TransitionDecision) => void;
    headingLevel?: "h2" | "h3";
    className?: string;
}): React.JSX.Element;
export { TransitionSection, type CareReturn, type CareTransition, type FollowUpTask, type HandoffMedication, type PrimaryCareHandoff, type ReadmissionRisk, type TransitionDecision, };
