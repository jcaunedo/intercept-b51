import * as React from "react";
import type { PanelHospital } from "../shared/patient-panel";
import { type ScheduleShift, type ScheduleShiftAction, type ScheduleShiftKind, type ScheduleShiftStatus } from "./schedule-calendar";
type ScheduleView = "month" | "week" | "day";
type ScheduleTab = "mine" | "open";
type ScheduleRequestKind = "time-off" | "swap" | "availability";
type SchedulePanelProps = {
    shifts: ScheduleShift[];
    openShifts?: ScheduleShift[];
    hospitals: PanelHospital[];
    defaultView?: ScheduleView;
    defaultTab?: ScheduleTab;
    defaultDate?: string;
    onShiftAction?: (shiftId: string, action: ScheduleShiftAction) => void;
    onNewRequest?: (kind: ScheduleRequestKind) => void;
};
declare function SchedulePanel({ shifts, openShifts, hospitals, defaultView, defaultTab, defaultDate, onShiftAction, onNewRequest, }: SchedulePanelProps): React.JSX.Element;
export { SchedulePanel, type ScheduleRequestKind, type ScheduleShift, type ScheduleShiftAction, type ScheduleShiftKind, type ScheduleShiftStatus, type SchedulePanelProps, type ScheduleTab, type ScheduleView, };
