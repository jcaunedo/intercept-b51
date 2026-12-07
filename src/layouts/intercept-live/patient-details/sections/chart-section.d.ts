import * as React from "react";
import type { PatientPlanOfCareStatus } from "../activity";
type ChartProblemStatus = "active" | "recurrence" | "relapse" | "inactive" | "remission" | "resolved";
type ChartProblem = {
    name: string;
    status: ChartProblemStatus;
    type?: "acute" | "chronic";
    onset?: string;
    notedBy?: string;
    history?: {
        at: string;
        status: ChartProblemStatus;
        by?: string;
    }[];
    carePlan?: PatientPlanOfCareStatus;
    added?: boolean;
};
type ChartAllergy = {
    substance: string;
    reaction?: string;
    severity?: "mild" | "moderate" | "severe";
    added?: boolean;
};
type ChartHistoryItem = {
    name: string;
    note?: string;
    detail?: string;
    added?: boolean;
};
type ChartHomeMedication = {
    name: string;
    dose: string;
    schedule?: string;
    inpatient?: "continued" | "held" | "changed" | "stopped";
    added?: boolean;
};
type ChartMedicalCondition = ChartHistoryItem & {
    diagnosed?: string;
    status?: ChartProblemStatus;
};
type ChartSurgicalProcedure = ChartHistoryItem & {
    date?: string;
};
type ChartFact = {
    label: string;
    value: string;
    added?: boolean;
};
type ChartResultFlag = "high" | "low" | "critical";
type ChartResult = {
    name: string;
    value?: string;
    unit?: string;
    range?: string;
    flag?: ChartResultFlag;
    status?: "pending" | "resulted" | "preliminary" | "corrected" | "cancelled" | "none";
    resultedAt?: string;
    collectedAt?: string;
    previous?: {
        value: string;
        at: string;
        flag?: ChartResultFlag;
    };
    original?: string;
    reason?: string;
};
type ChartResultPanel = {
    name: string;
    results: ChartResult[];
};
type ChartCulture = {
    specimen: string;
    collectedAt: string;
    status: "pending" | "no-growth" | "preliminary" | "final";
    summary: string;
    organism?: string;
    susceptibilities?: {
        antibiotic: string;
        result: "S" | "I" | "R";
    }[];
    updatedAt?: string;
};
type ChartReportSection = {
    heading: string;
    lines: string[];
};
type ChartImagingReport = {
    study: string;
    performedAt: string;
    status: "preliminary" | "final";
    impression: string;
    findings: string;
    sections?: ChartReportSection[];
    history?: {
        label: string;
        at: string;
        by?: string;
    }[];
    readBy?: string;
    added?: boolean;
};
type PatientChart = {
    source: string;
    updatedAt: string;
    admissionReason?: string;
    admissionHeadline?: string;
    admittedAt?: string;
    surgeryAt?: string;
    inEmergencyDepartment?: boolean;
    problems: ChartProblem[];
    allergies?: ChartAllergy[];
    codeStatus?: {
        status: string;
        orderedAt?: string;
        discussedWith?: string;
        previous?: {
            status: string;
            until: string;
        };
    };
    precautions?: ChartHistoryItem[];
    medicalHistory: ChartMedicalCondition[];
    surgicalHistory: ChartSurgicalProcedure[];
    socialHistory: string[];
    familyHistory?: ChartHistoryItem[];
    functionalBaseline?: ChartFact[];
    functionalAssessment?: {
        at: string;
        by?: string;
        organization?: string;
        setting: "admission" | "emergency";
        noteId?: string;
    };
    immunizations?: {
        name: string;
        when: string;
        added?: boolean;
    }[];
    implantedDevices?: ChartHistoryItem[];
    conditionSpecific?: {
        name: string;
        items: ChartFact[];
    };
    homeMedications: ChartHomeMedication[];
    panels: ChartResultPanel[];
    cultures: ChartCulture[];
    imaging: ChartImagingReport[];
};
type ChartRecordFacts = {
    codeStatus?: string;
    codeStatusOrder?: {
        orderedAt: string;
        discussedWith?: string;
        previous?: {
            status: string;
            at: string;
        };
    };
    fallRisk?: {
        scale: string;
        score: number;
        risk: string;
        precautions: string[];
    };
    orders?: {
        active: {
            type: string;
            name: string;
            details: string;
            status: string;
        }[];
    };
    planOfCare?: {
        items: {
            problem: string;
            status: PatientPlanOfCareStatus;
        }[];
    };
};
declare function chartWithRecord(chart: PatientChart, record: ChartRecordFacts | undefined): PatientChart;
declare const emrLabel = "EMR";
declare const isActiveProblem: (problem: Pick<ChartProblem, "status">) => boolean;
type ChartSectionProps = {
    chart: PatientChart;
    patientId?: string;
    onOpenAdmissionNote?: () => void;
    onShowMedications?: () => void;
    onOpenNote?: (noteId: string) => void;
    onShowOrders?: () => void;
    onShowRecord?: () => void;
};
declare function ChartSection({ chart, patientId, onOpenAdmissionNote, onShowMedications, onOpenNote, onShowOrders, onShowRecord }: ChartSectionProps): React.JSX.Element;
export { ChartSection, chartWithRecord, emrLabel, isActiveProblem, type ChartAllergy, type ChartCulture, type ChartFact, type ChartHistoryItem, type ChartHomeMedication, type ChartImagingReport, type ChartReportSection, type ChartMedicalCondition, type ChartProblem, type ChartProblemStatus, type ChartSurgicalProcedure, type ChartRecordFacts, type ChartResult, type ChartResultFlag, type ChartResultPanel, type ChartSectionProps, type PatientChart, };
