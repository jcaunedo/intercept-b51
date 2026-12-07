import type { MonitorVitals } from "@/components/data-display/patient-monitor";
import type { PatientRecord } from "../patient-details";
import type { NoteAiField, NoteChartBlockId } from "./note-templates";
type NoteChartTable = {
    columns: string[];
    rows: {
        label: string;
        cells: {
            value: string;
            abnormal?: boolean;
        }[];
    }[];
};
type NoteChartBlock = {
    source: string;
    asOf: string;
    table?: NoteChartTable;
    lines?: string[];
};
type NoteChart = Partial<Record<NoteChartBlockId, NoteChartBlock>>;
type NoteAuthor = {
    name: string;
    role: string;
};
type NoteContext = {
    author: NoteAuthor;
    readChart: () => NoteChart;
    ai?: Partial<Record<NoteAiField, string>>;
    loggedMinutes?: number;
    participants?: string[];
};
declare function readNoteChart(record: PatientRecord, monitor?: MonitorVitals): NoteChart;
declare function noteContextFrom(record: PatientRecord, monitor?: MonitorVitals): NoteContext | null;
export { noteContextFrom, readNoteChart, type NoteAuthor, type NoteChart, type NoteChartBlock, type NoteChartTable, type NoteContext, };
