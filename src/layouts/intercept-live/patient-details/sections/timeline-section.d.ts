import * as React from "react";
import type { MonitorVitals } from "@/components/data-display/patient-monitor";
import { type PatientTimeline, type TimelineAlertSeverity, type TimelineEvent, type TimelineEventKind, type TimelineLane, type TimelineLaneColor, type TimelineLaneGroup, type TimelinePoint } from "@/components/data-display/timeline-grid";
import type { PatientChart } from "./chart-section";
import { type PatientLabTrends } from "./lab-trends";
type TimelineSectionProps = {
    timeline: PatientTimeline;
    lastViewedAt?: string;
    liveVitals?: MonitorVitals;
    onOpenAlert?: (alertId: string) => void;
};
declare function TimelineSection({ timeline, lastViewedAt, liveVitals, onOpenAlert }: TimelineSectionProps): React.JSX.Element;
declare function withLabLanes(timeline: PatientTimeline, chart: PatientChart | undefined, trends: PatientLabTrends | undefined): PatientTimeline;
export { TimelineSection, withLabLanes, type PatientTimeline, type TimelineAlertSeverity, type TimelineEvent, type TimelineEventKind, type TimelineLane, type TimelineLaneColor, type TimelineLaneGroup, type TimelinePoint, type TimelineSectionProps, };
