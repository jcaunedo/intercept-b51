type EmrFeedState = "current" | "delayed" | "unavailable";
type EmrFeed = {
    id: string;
    label: string;
    description: string;
    state: EmrFeedState;
    updatedAt?: string;
    access: "read" | "write" | "read-only";
    note?: string;
};
type EmrWriteBack = {
    id: string;
    title: string;
    author: string;
    at: string;
    status: "written" | "failed" | "waiting";
    detail?: string;
};
type PatientEmr = {
    name: string;
    hospital: string;
    state: "connected" | "delayed" | "unavailable";
    checkedAt: string;
    encounter?: {
        status: string;
        admittedAt?: string;
        account?: string;
        icuStay?: string;
    };
    feeds: EmrFeed[];
    writeBacks: EmrWriteBack[];
};
type EpicSectionProps = {
    emr: PatientEmr;
    onOpenChart?: () => void;
};
declare function EpicSection({ emr, onOpenChart }: EpicSectionProps): import("react").JSX.Element;
export { EpicSection, type EmrFeed, type EmrFeedState, type EmrWriteBack, type EpicSectionProps, type PatientEmr };
