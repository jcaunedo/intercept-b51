type NoteChartBlockId = "vitals" | "io" | "medications" | "home-medications" | "allergies" | "history" | "drips" | "oxygen" | "labs";
type NoteAiField = "summary" | "plan";
type NoteTemplateSection = {
    kind: "text";
    id: string;
    heading: string;
    required?: boolean;
    placeholder?: string;
    ai?: NoteAiField;
    aliases?: string[];
} | {
    kind: "chart";
    id: string;
    heading: string;
    block: NoteChartBlockId;
} | {
    kind: "best-practices";
    id: string;
    heading: string;
} | {
    kind: "attestation";
    id: string;
    heading: string;
};
type NoteTypeId = "initial" | "progress" | "event" | "brief-event";
type NoteTemplate = {
    id: NoteTypeId;
    name: string;
    description: string;
    sections: NoteTemplateSection[];
};
declare const noteTemplates: NoteTemplate[];
declare function noteTemplateFor(type: string): NoteTemplate | undefined;
declare const bestPracticeItems: readonly [{
    readonly id: "vte";
    readonly label: "VTE prophylaxis";
}, {
    readonly id: "stress-ulcer";
    readonly label: "Stress ulcer prophylaxis";
}, {
    readonly id: "nutrition";
    readonly label: "Nutrition";
}, {
    readonly id: "glycemic";
    readonly label: "Glycemic control";
}, {
    readonly id: "vent";
    readonly label: "Vent liberation (if applicable)";
}];
type BestPracticeId = (typeof bestPracticeItems)[number]["id"];
type AttestationVersion = "critical-care" | "standard";
declare const attestationVersions: Record<AttestationVersion, {
    label: string;
    description: string;
    text: (minutes: string) => string;
}>;
declare const attestationLines: {
    consent: string;
    audiovisual: string;
};
export { attestationLines, attestationVersions, bestPracticeItems, noteTemplateFor, noteTemplates, type AttestationVersion, type BestPracticeId, type NoteAiField, type NoteChartBlockId, type NoteTemplate, type NoteTemplateSection, type NoteTypeId, };
