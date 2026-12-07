import * as React from "react";
import type { NoteContext } from "./note-chart";
type PatientNoteStatus = "draft" | "signed" | "written-back" | "write-back-failed";
type PatientNote = {
    id: string;
    type: string;
    author: {
        name: string;
        role: string;
        organization?: string;
    };
    at: string;
    origin: "hospital" | "intercept";
    status: PatientNoteStatus;
    writtenBackAt?: string;
    failure?: string;
    scribe?: {
        sessionAt: string;
        minutesSaved?: number;
    };
    aiDrafted?: boolean;
    sections: {
        heading?: string;
        text: string;
    }[];
    fields?: {
        label: string;
        value: string;
        code?: string;
    }[];
};
type PatientNotes = {
    emr: string;
    writeBack?: boolean;
    notes: PatientNote[];
};
type NotesSectionProps = {
    notes: PatientNotes;
    context?: NoteContext | null;
    onNewNote?: (type?: string) => void;
    onEditNote?: (noteId: string) => void;
    onSignNote?: (note: PatientNote) => void;
    onRetryWriteBack?: (noteId: string) => void;
    request?: NotesRequest;
};
type NotesRequest = {
    noteId: string;
    id: number;
};
declare function NotesSection({ notes: { emr, writeBack, notes }, context, onNewNote, onEditNote, onSignNote, onRetryWriteBack, request, }: NotesSectionProps): React.JSX.Element;
export { NotesSection, type NotesRequest, type NotesSectionProps, type PatientNote, type PatientNotes, type PatientNoteStatus };
