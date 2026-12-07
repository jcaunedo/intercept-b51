import type { PatientMonitorData } from "../patient-details";
type VitalParameter = "hr" | "bp" | "map" | "spo2" | "rr" | "temp" | "etco2" | "glucose";
type VitalReading = {
    at: string;
    value: number;
    diastolic?: number;
};
type VitalSeries = {
    parameter: VitalParameter;
    source: string;
    limits?: [number, number];
    staleAfterMinutes: number;
    chartedEveryMinutes: number;
    readings: VitalReading[];
};
type PatientVitals = {
    series: VitalSeries[];
};
type VitalsSectionProps = {
    vitals: PatientVitals;
    monitor?: PatientMonitorData;
};
declare const parameters: Record<VitalParameter, {
    label: string;
    name: string;
    unit: string;
    color: string;
    digits?: number;
}>;
declare const formatValue: (parameter: VitalParameter, value: number) => string;
declare function limitState(value: number | undefined, limits?: [number, number]): {
    glyph: string;
    words: string;
} | undefined;
declare function LatestVitals({ vitals, monitor }: VitalsSectionProps): import("react").JSX.Element;
export { formatValue as formatVitalValue, LatestVitals, limitState, parameters as vitalParameters, type PatientVitals, type VitalParameter, type VitalReading, type VitalSeries, type VitalsSectionProps, };
