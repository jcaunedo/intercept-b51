import * as React from "react";
type OutcomeFormat = "hours" | "minutes" | "percent" | "days" | "ratio" | "usd" | "count";
type OutcomeValue = {
    baseline: number | null;
    pilot: number;
};
type OutcomeBreakdownId = "payer" | "rurality";
type OutcomeBreakdown = {
    id: OutcomeBreakdownId;
    label: string;
    groups: {
        id: string;
        label: string;
        detail?: string;
        patients: number;
    }[];
};
type OutcomeMetric = {
    id: string;
    label: string;
    detail?: string;
    format: OutcomeFormat;
    better: "up" | "down";
    overall: OutcomeValue;
    by?: Partial<Record<OutcomeBreakdownId, Record<string, OutcomeValue | null>>>;
    notByPatient?: string;
};
type OutcomeSection = {
    id: "access" | "quality" | "affordability";
    title: string;
    description: string;
    metrics: OutcomeMetric[];
};
type OutcomeHospital = {
    id: string;
    name: string;
    role: "hub" | "spoke";
    transfersRetained: number;
    costAvoided: number;
    revenueRetained: number | null;
};
type OutcomeScenarioEvent = {
    id: string;
    scenario: string;
    patient: string;
    hospital: string;
    written: string;
    payer: string;
};
type OutcomeReport = {
    title: string;
    evidenceTitle: string;
    contents: string[];
    evidence: string[];
};
type OutcomesData = {
    period: string;
    baseline: string;
    source: string;
    synthetic?: boolean;
    headline: string[];
    breakdowns: OutcomeBreakdown[];
    sections: OutcomeSection[];
    hospitals: OutcomeHospital[];
    scenarios: OutcomeScenarioEvent[];
    report: OutcomeReport;
};
type AnalyticsPanelProps = {
    data: OutcomesData;
    onExport?: () => void;
};
declare function formatValue(value: number, format: OutcomeFormat): string;
declare function formatChange(value: OutcomeValue, format: OutcomeFormat, better: OutcomeMetric["better"]): {
    text: string;
    direction: "new";
    words: string;
} | {
    text: string;
    direction: "same";
    words: string;
} | {
    text: string;
    direction: "worse" | "better";
    words: string;
};
declare function AnalyticsPanel({ data, onExport }: AnalyticsPanelProps): React.JSX.Element;
export { AnalyticsPanel, formatChange, formatValue, type AnalyticsPanelProps, type OutcomeBreakdown, type OutcomeBreakdownId, type OutcomeFormat, type OutcomeHospital, type OutcomeMetric, type OutcomeReport, type OutcomeScenarioEvent, type OutcomeSection, type OutcomesData, type OutcomeValue, };
