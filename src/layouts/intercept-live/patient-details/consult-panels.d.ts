import * as React from "react";
import { type LiveFeedEntry } from "@/components/data-display/live-feed";
import { type AlertConsultState, type AlertDetailData, type PatientConsultData } from "../alert-panel/alert-panel";
import type { CarePathwayDecision } from "../alert-panel/care-pathway";
import type { DischargeDecision } from "../alert-panel/discharge-plan";
import type { KeepOrTransferDecision } from "../alert-panel/keep-or-transfer";
import type { BundleDecision } from "../alert-panel/sepsis-bundle";
type PatientPathways = {
    details: AlertDetailData[];
    onPathwayDecision?: (alertId: string, decision: CarePathwayDecision, detail: AlertDetailData) => void;
    onTransferDecision?: (alertId: string, decision: KeepOrTransferDecision, detail: AlertDetailData) => void;
    onBundleDecision?: (alertId: string, decision: BundleDecision) => void;
    onDischargeDecision?: (decision: DischargeDecision) => void;
};
declare function useOpenPathwayPanel(): () => void;
declare function useOpenAlertsPanel(): () => void;
declare function useAlertPathwayPanel(): {
    shownAlertId: string | undefined;
    toggle: (alertId: string) => void;
    show: (alertId: string) => void;
};
declare function PatientConsultPanels({ data, pathways, defaultConsult, defaultPathway, onOpenConsult, onOpenMessages, onConsultNote, onSendMessage, onConsultOpenChange, }: {
    data: PatientConsultData;
    defaultConsult?: AlertConsultState;
    defaultPathway?: {
        alertId?: string;
        focus?: "discharge";
    };
    pathways?: PatientPathways;
    onOpenConsult?: () => void;
    onOpenMessages?: () => void;
    onConsultNote?: (note: string) => void;
    onSendMessage?: (text: string) => void;
    onConsultOpenChange?: (open: boolean) => void;
}): React.JSX.Element;
declare function PatientAlertsPanel({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
declare function PatientLiveFeedPanel({ entries }: {
    entries: LiveFeedEntry[];
}): React.JSX.Element;
export { PatientAlertsPanel, PatientConsultPanels, PatientLiveFeedPanel, useAlertPathwayPanel, useOpenAlertsPanel, useOpenPathwayPanel, type PatientPathways, };
