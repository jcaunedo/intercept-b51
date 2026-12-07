import * as React from "react";
import type { MonitorVitals } from "@/components/data-display/patient-monitor";
type TimelinePoint = {
    at: string;
    value: number | null;
    low?: number;
    high?: number;
};
type TimelineLaneGroup = "monitor" | "pump" | "ventilator" | "oxygen" | "support" | "labs";
type TimelineLaneColor = "heart" | "pressure" | "oxygen" | "breathing" | "temperature" | "infusion" | "sedation" | "fluid" | "other" | "fio2" | "peep" | "lab" | "lab-2";
type TimelineLane = {
    id: string;
    group: TimelineLaneGroup;
    label: string;
    unit: string;
    kind: "line" | "band" | "step" | "dots";
    color: TimelineLaneColor;
    source: string;
    limits?: {
        low?: number;
        high?: number;
    };
    staleAfterMinutes?: number;
    showValues?: boolean;
    decimals?: number;
    points: TimelinePoint[];
};
type TimelineEventKind = "care" | "drip" | "ventilator" | "lab" | "note" | "alert";
type TimelineAlertSeverity = "critical" | "high" | "medium" | "low" | "resolved";
type TimelineEvent = {
    id: string;
    at: string;
    kind: TimelineEventKind;
    label: string;
    severity?: TimelineAlertSeverity;
    alertId?: string;
};
type PatientTimeline = {
    lanes: TimelineLane[];
    events: TimelineEvent[];
};
declare const timelineLaneGroups: {
    id: TimelineLaneGroup;
    label: string;
    heading: string;
}[];
declare const timelineEventKinds: Record<TimelineEventKind, {
    label: string;
    plural: string;
    letter?: string;
    className: string;
}>;
declare const timelineEventKindOrder: TimelineEventKind[];
declare const timelineSeverityWords: Record<TimelineAlertSeverity, string>;
declare function timelineValueAt(lane: TimelineLane, at: number): TimelinePoint | undefined;
declare const formatTimelineValue: (lane: TimelineLane, value: number) => string;
declare const limitTones: {
    readonly high: {
        readonly text: "text-severity-high-prominent";
        readonly stroke: "stroke-severity-high/60";
    };
    readonly low: {
        readonly text: "text-severity-low-prominent";
        readonly stroke: "stroke-severity-low/60";
    };
};
declare function TimelineValueFlag({ lane, value }: {
    lane: TimelineLane;
    value: number;
}): React.JSX.Element | null;
declare const timelineEventWords: (event: TimelineEvent) => string;
declare function TimelineEventMarker({ kind, severity, className, }: {
    kind: TimelineEventKind;
    severity?: TimelineAlertSeverity;
    className?: string;
}): React.JSX.Element;
type TimelineGridProps = Omit<React.ComponentProps<"div">, "children"> & {
    lanes: TimelineLane[];
    events: TimelineEvent[];
    windowStart: number;
    windowEnd: number;
    tickMinutes: number;
    keyStep?: number;
    label: string;
    now: number | null;
    lastViewedAt?: string;
    liveVitals?: MonitorVitals;
    onOpenAlert?: (alertId: string) => void;
    onWindowEndChange?: (windowEnd: number) => void;
    valuesSide?: "right" | "left";
    emptyText?: string;
};
declare function TimelineGrid({ lanes, events, windowStart: start, windowEnd: viewEnd, tickMinutes, keyStep, label, now, lastViewedAt, liveVitals, onOpenAlert, onWindowEndChange, valuesSide, emptyText, className, ...props }: TimelineGridProps): React.JSX.Element;
export { TimelineGrid, TimelineEventMarker, TimelineValueFlag, formatTimelineValue, timelineEventKindOrder, timelineEventKinds, timelineEventWords, timelineLaneGroups, timelineSeverityWords, timelineValueAt, limitTones as timelineLimitTones, type PatientTimeline, type TimelineAlertSeverity, type TimelineEvent, type TimelineEventKind, type TimelineGridProps, type TimelineLane, type TimelineLaneColor, type TimelineLaneGroup, type TimelinePoint, };
