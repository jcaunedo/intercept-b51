import * as React from "react";
import { type ChartResult, type ChartResultFlag, type PatientChart } from "./chart-section";
type LabTrendPoint = {
    at: string;
    value: string;
    resultedAt?: string;
    flag?: ChartResultFlag;
    note?: string;
};
type LabTrendBaseline = {
    value: number;
    label: string;
};
type LabTrendEvent = {
    id: string;
    at: string;
    label: string;
};
type PatientLabTrends = {
    history?: Record<string, LabTrendPoint[]>;
    baselines?: Record<string, LabTrendBaseline>;
    events?: LabTrendEvent[];
};
type LabTrendsRequest = {
    test: string;
    action: "show" | "toggle" | "add" | "pick" | "compare";
    id: number;
} | {
    action: "actual";
    id: number;
} | {
    action: "default";
    id: number;
};
type LabTrendsSelection = {
    name: string;
    style: SeriesStyle;
    drawn: boolean;
};
declare const labTrendProfiles: {
    id: string;
    label: string;
    match: RegExp;
    tests: string[];
}[];
declare const seriesStyles: {
    color: string;
    dash?: string;
}[];
declare function parseRange(range: string | undefined): {
    low?: number;
    high?: number;
} | undefined;
type Point = {
    at: number;
    value: number;
    text: string;
    collectedAt?: string;
    resultedAt?: string;
    flag?: ChartResultFlag;
    note?: string;
};
type LabTest = {
    name: string;
    panel: string;
    unit?: string;
    rangeText?: string;
    range?: {
        low?: number;
        high?: number;
    };
    points: Point[];
    baseline?: LabTrendBaseline;
    latest: ChartResult;
};
declare function labTests(chart: PatientChart, trends: PatientLabTrends | undefined): LabTest[];
declare const trendableTests: (chart: PatientChart, trends?: PatientLabTrends) => Set<string>;
type SeriesStyle = (typeof seriesStyles)[number];
declare function SeriesSwatch({ style, className }: {
    style: SeriesStyle;
    className?: string;
}): React.JSX.Element;
declare function LabTrendsShiftHint(): React.JSX.Element;
type LabTrendsProps = {
    chart: PatientChart;
    trends?: PatientLabTrends;
    encounterStart?: string;
    source?: React.ReactNode;
    request?: LabTrendsRequest;
    onFocusChange?: (tests: string[]) => void;
    onSelectionChange?: (selection: LabTrendsSelection[]) => void;
    onComparingChange?: (comparing: boolean) => void;
    onDefaultChange?: (changed: boolean) => void;
};
declare function LabTrends({ chart, trends, encounterStart, source, request, onFocusChange, onSelectionChange, onComparingChange, onDefaultChange }: LabTrendsProps): React.JSX.Element;
export { LabTrends, LabTrendsShiftHint, labTrendProfiles, labTests, parseRange, SeriesSwatch, trendableTests, type LabTest, type LabTrendsSelection, type SeriesStyle, type LabTrendBaseline, type LabTrendEvent, type LabTrendPoint, type LabTrendsProps, type LabTrendsRequest, type PatientLabTrends, };
