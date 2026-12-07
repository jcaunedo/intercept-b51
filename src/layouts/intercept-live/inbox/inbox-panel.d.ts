import * as React from "react";
import type { TriageAlert, TriageAlertAction } from "../monitoring/triage-queue";
type InboxItemKind = "signature" | "order" | "write-back" | "handoff" | "follow-up";
type InboxItem = {
    id: string;
    kind: InboxItemKind;
    patientId?: string;
    title: string;
    detail?: string;
    source?: string;
    priority?: "high" | "routine";
    receivedAt: string;
    dueAt?: string;
    unread?: boolean;
    done?: {
        at: string;
        by?: string;
    };
    assignee?: string;
    section?: string;
};
type InboxItemAction = "done" | "undo" | "decline";
type InboxPatient = {
    id: string;
    lastName: string;
    firstName?: string;
    hospital?: string;
    unit?: string;
    room?: string;
    bed?: string;
    photo?: string;
};
type InboxPanelProps = {
    items: InboxItem[];
    alerts?: TriageAlert[];
    patients: InboxPatient[];
    onAlertAction?: (alertId: string, action: TriageAlertAction) => void;
    onItemAction?: (itemId: string, action: InboxItemAction) => void;
};
declare function InboxPanel({ items, alerts, patients, onAlertAction, onItemAction }: InboxPanelProps): React.JSX.Element;
export { InboxPanel, type InboxItem, type InboxItemAction, type InboxItemKind, type InboxPanelProps, type InboxPatient, };
