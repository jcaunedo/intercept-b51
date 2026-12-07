import * as React from "react";
import { type LucideIcon } from "lucide-react";
import type { PanelHospital } from "../shared/patient-panel";
type ScheduleShiftKind = "day" | "night" | "on-call" | "time-off";
type ScheduleShiftStatus = "published" | "draft" | "swap-requested" | "offered" | "pending" | "approved";
type ScheduleShift = {
    id: string;
    kind: ScheduleShiftKind;
    start: string;
    end: string;
    hospitalIds: string[];
    role?: string;
    callQueues?: string[];
    status?: ScheduleShiftStatus;
    note?: string;
};
type ScheduleShiftAction = "swap" | "give-away" | "cancel" | "pick-up";
declare const shiftKinds: Record<ScheduleShiftKind, {
    label: string;
    short: string;
    icon: LucideIcon;
    chip: string;
    swatch: string;
    border: string;
}>;
declare const shiftKindOrder: ScheduleShiftKind[];
declare function startOfDay(date: Date): Date;
declare function addDays(date: Date, days: number): Date;
declare function addMonths(date: Date, months: number): Date;
declare function startOfWeek(date: Date): Date;
declare function isSameDay(a: Date, b: Date): boolean;
type ParsedShift = ScheduleShift & {
    startDate: Date;
    endDate: Date;
    open?: boolean;
};
declare function parseShift(shift: ScheduleShift, open?: boolean): ParsedShift;
declare function showsOnDay(shift: ParsedShift, day: Date): boolean;
declare function shiftHours(shift: ParsedShift): number;
type ViewProps = {
    shifts: ParsedShift[];
    hospitals: PanelHospital[];
    requestedIds: ReadonlySet<string>;
    onAction?: (shift: ParsedShift, action: ScheduleShiftAction) => void;
    today: Date;
};
declare function MonthView({ month, shifts, hospitals, requestedIds, onAction, today, onOpenDay, }: ViewProps & {
    month: Date;
    onOpenDay: (day: Date) => void;
}): React.JSX.Element;
declare function TimeGridView({ days, shifts, hospitals, requestedIds, onAction, today }: ViewProps & {
    days: Date[];
}): React.JSX.Element;
declare function MiniCalendar({ selected, onSelect, shifts, today, }: {
    selected: Date;
    onSelect: (day: Date) => void;
    shifts: ParsedShift[];
    today: Date;
}): React.JSX.Element;
export { MiniCalendar, MonthView, TimeGridView, addDays, addMonths, isSameDay, parseShift, shiftHours, shiftKindOrder, shiftKinds, showsOnDay, startOfDay, startOfWeek, type ParsedShift, type ScheduleShift, type ScheduleShiftAction, type ScheduleShiftKind, type ScheduleShiftStatus, };
