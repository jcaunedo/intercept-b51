import * as React from "react";
import type { PatientCensusCardProps } from "@/components/cards/patient-census-card";
import type { PatientMonitorProps } from "@/components/data-display/patient-monitor";
import type { AvatarFallbackProps } from "@/components/data-display/avatar";
import { type PatientHeaderClinicalStatus } from "@/components/data-display/patient-header";
import type { PatientDetailsView, PatientStepper } from "../intercept-live";
import { type EscalationTarget, type TriageAlert, type TriageAlertAction } from "../monitoring/triage-queue";
import { type AvatarTone } from "../shared/patient-avatar";
import type { AlertConsultState, AlertDetailData, PatientConsultData } from "../alert-panel/alert-panel";
import { type CarePathwayDecision } from "../alert-panel/care-pathway";
import type { DischargeDecision, DischargePlan } from "../alert-panel/discharge-plan";
import type { KeepOrTransferDecision } from "../alert-panel/keep-or-transfer";
import type { BundleDecision } from "../alert-panel/sepsis-bundle";
import { type PatientActivity, type PatientCarePlan, type PatientPlanOfCare } from "./activity";
import { type PatientPathways } from "./consult-panels";
import { type PatientCamera } from "./sections/camera-section";
import { type PatientChart } from "./sections/chart-section";
import { type PatientEmr } from "./sections/epic-section";
import type { PatientLabTrends } from "./sections/lab-trends";
import { type PatientMedications } from "./sections/medications-section";
import { type PatientNotes } from "./sections/notes-section";
import { type PatientOrders } from "./sections/orders-section";
import { type SepsisCase } from "./sections/sepsis-section";
import { type PatientTimeline } from "./sections/timeline-section";
import type { CareTransition, TransitionDecision } from "./sections/transition-section";
import { type PatientVitals } from "./sections/vitals-section";
type PatientDetailsPatient = Pick<PatientCensusCardProps, "lastName" | "firstName" | "photo" | "mrn" | "sex" | "age" | "hospital" | "unit" | "room" | "bed" | "acuity" | "trajectory" | "tags"> & {
    id: string;
};
type SepsisScreen = {
    agent: string;
    flaggedAt: string;
    indicators: string[];
};
type VentilatorSetting = {
    label: string;
    value: string;
    unit?: string;
    set?: string;
    change?: {
        from: string;
        at: string;
    };
};
type PatientVentilator = {
    support: string;
    mode?: string;
    settings: VentilatorSetting[];
    abg?: {
        values: string;
        collectedAt: string;
    };
    source: string;
    updatedAt: string;
};
type PatientFallRisk = {
    scale: string;
    score: number;
    risk: string;
    assessedAt: string;
    previous?: {
        score: number;
        at: string;
    };
    precautions: string[];
};
type PatientCodeStatusOrder = {
    orderedAt: string;
    discussedWith?: string;
    previous?: {
        status: string;
        at: string;
    };
};
type PatientAllergy = {
    substance: string;
    reaction: string;
    severity: "mild" | "moderate" | "severe";
    kind?: "allergy" | "intolerance";
    verified: boolean;
    recordedAt: string;
};
type PatientIsolationOrder = {
    reason: string;
    orderedAt: string;
};
type PatientEcmo = {
    mode: string;
    settings: VentilatorSetting[];
    source: string;
    updatedAt: string;
};
type PatientInfusion = {
    drug: string;
    rate?: string;
    change?: {
        direction: "up" | "down";
        from: string;
        at: string;
    };
    updatedAt: string;
};
type PatientLab = {
    name: string;
    value?: string;
    unit?: string;
    flag?: "high" | "low" | "critical";
    resultedAt?: string;
    previous?: {
        value: string;
        at: string;
        flag?: "high" | "low" | "critical";
    };
    collectedAt?: string;
};
type CareTeamMember = {
    role: string;
    name: string;
    initials: string;
    src?: string;
    tone?: AvatarFallbackProps["tone"];
    organization?: string;
    presence?: "online" | "away" | "offline";
    you?: boolean;
};
type PatientBrief = {
    title?: string;
    text: string;
    sourceCount: number;
    updatedAt: string;
    lastViewedAt?: string;
};
type PatientEarlyWarning = {
    score: string;
    value: number;
    band: string;
    alertBand: string;
    threshold: number;
    updatedAt: string;
    crossedAt?: string;
    trend: {
        at: string;
        value: number;
    }[];
    inputs: {
        label: string;
        value: string;
        points: number;
    }[];
};
type PatientFluids = {
    netBalance: string;
    weightChange: string;
    window: string;
    chartedAt: string;
    chartedBy?: string;
};
type PatientFinding = {
    name: string;
    value: string;
    unit?: string;
    context?: string;
    since?: string;
    chartedAt?: string;
    staleAfterMinutes?: number;
    note?: string;
    previous?: {
        value: string;
        at: string;
    };
};
type PatientRecord = {
    id: string;
    photo?: string;
    weight?: string;
    account?: string;
    icuStay?: string;
    unreadMessages?: number;
    brief?: PatientBrief;
    alertHistory?: TriageAlert[];
    codeStatus?: string;
    allergies?: string[];
    allergyDetails?: PatientAllergy[];
    isolation?: string;
    diagnosis?: string;
    problems?: string[];
    admittedAt?: string;
    admittedFrom?: string;
    icuAdmittedAt?: string;
    ventilator?: PatientVentilator;
    infusions?: PatientInfusion[];
    labs?: PatientLab[];
    labsBrief?: PatientBrief;
    labTrends?: PatientLabTrends;
    findings?: PatientFinding[];
    careTeam?: CareTeamMember[];
    careTeamShift?: {
        endsAt: string;
        upcoming: CareTeamMember[];
    };
    vitals?: PatientVitals;
    chart?: PatientChart;
    timeline?: PatientTimeline;
    medications?: PatientMedications;
    orders?: PatientOrders;
    emr?: PatientEmr;
    notes?: PatientNotes;
    sepsis?: SepsisCase;
    sepsisScreen?: SepsisScreen;
    camera?: PatientCamera;
    fallRisk?: PatientFallRisk;
    codeStatusOrder?: PatientCodeStatusOrder;
    isolationOrder?: PatientIsolationOrder;
    ecmo?: PatientEcmo;
    earlyWarning?: PatientEarlyWarning;
    fluids?: PatientFluids;
    activity?: PatientActivity[];
    carePlan?: PatientCarePlan;
    planOfCare?: PatientPlanOfCare;
    clinicalStatus?: PatientHeaderClinicalStatus;
    discharge?: DischargePlan;
    transition?: CareTransition;
};
type PatientMonitorData = Pick<PatientMonitorProps, "vitals" | "limits" | "alarmPriorities" | "acknowledgedAlarms" | "trends">;
type PatientDetailsProps = {
    patient: PatientDetailsPatient;
    tone?: AvatarFallbackProps["tone"];
    record?: PatientRecord;
    monitor?: PatientMonitorData;
    alerts?: TriageAlert[];
    leftAlerts?: TriageAlert[];
    escalationTargets?: EscalationTarget[];
    onAlertAction?: (alertId: string, action: TriageAlertAction) => void;
    onAction?: (action: PatientAction) => void;
    onDischargeDecision?: (decision: DischargeDecision) => void;
    onTransitionDecision?: (decision: TransitionDecision) => void;
    defaultSection?: string;
    consult?: PatientConsultData;
    defaultConsult?: AlertConsultState;
    defaultPathway?: {
        alertId?: string;
        focus?: "discharge";
    };
    pathways?: PatientPathways;
};
type PatientAction = "raise-concern" | "huddle-team" | "video-consult" | "escalate" | "messages" | "new-note" | "new-order" | "new-task" | "consult-request" | "new-referral" | "start-pathway" | "log-time" | "handoff" | "copy-link" | "admission-note" | "care-team" | "care-team-huddle" | "care-team-video-consult" | "care-team-message";
type PatientActionTarget = {
    name: string;
    role?: string;
};
type SectionId = "overview" | "timeline" | "labs" | "chart" | "care-plan" | "medications" | "orders" | "discharge" | "emr" | "notes" | "sepsis" | "camera";
declare const patientDetailsTabs: {
    id: SectionId;
    label: string;
}[];
type PatientDetailsTabProps = Pick<PatientDetailsProps, "patient" | "record" | "monitor" | "alerts" | "onAction" | "onDischargeDecision" | "onTransitionDecision"> & {
    section: SectionId;
    onShowSection?: (section: SectionId) => void;
};
declare function PatientDetailsTab({ section, patient, record, monitor, alerts, onAction, onDischargeDecision, onTransitionDecision, onShowSection, }: PatientDetailsTabProps): React.JSX.Element;
declare function PatientDetails(props: PatientDetailsProps): React.JSX.Element;
type PatientDetailsSources = {
    patients?: PatientDetailsPatient[];
    monitoringPatients?: (PatientDetailsPatient & PatientMonitorData)[];
    records?: PatientRecord[];
    alerts?: TriageAlert[];
    escalationTargets?: EscalationTarget[];
    onAlertAction?: (alertId: string, action: TriageAlertAction) => void;
    onAction?: (patientId: string, action: PatientAction, target?: PatientActionTarget) => void;
    onDischargeDecision?: (patientId: string, decision: DischargeDecision) => void;
    onTransitionDecision?: (patientId: string, decision: TransitionDecision) => void;
    consults?: PatientConsultData[];
    alertDetails?: AlertDetailData[];
    onPathwayDecision?: (alertId: string, decision: CarePathwayDecision, detail: AlertDetailData) => void;
    onTransferDecision?: (alertId: string, decision: KeepOrTransferDecision, detail: AlertDetailData) => void;
    onBundleDecision?: (alertId: string, decision: BundleDecision) => void;
    tones?: ReadonlyMap<string, AvatarTone>;
};
declare function patientDetailsView(patientId: string, stepper: PatientStepper, { patients, monitoringPatients, records, alerts, escalationTargets, onAlertAction, onAction, onDischargeDecision, onTransitionDecision, consults, alertDetails, onPathwayDecision, onTransferDecision, onBundleDecision, tones: appTones, }: PatientDetailsSources): PatientDetailsView | null;
export { PatientDetails, PatientDetailsTab, patientDetailsTabs, patientDetailsView, type PatientDetailsTabProps, type CareTeamMember, type PatientDetailsPatient, type PatientDetailsProps, type PatientDetailsSources, type PatientInfusion, type PatientFallRisk, type PatientAllergy, type PatientCodeStatusOrder, type PatientIsolationOrder, type PatientEcmo, type PatientLab, type PatientAction, type PatientBrief, type PatientMonitorData, type PatientEarlyWarning, type PatientFinding, type PatientFluids, type PatientActionTarget, type PatientRecord, type SepsisScreen, type PatientVentilator, type VentilatorSetting, };
