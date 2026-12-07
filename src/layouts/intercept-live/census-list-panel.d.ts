import * as React from "react";
import { type CensusListPatient } from "@/components/data-display/census-list";
type CensusListEntry = CensusListPatient;
declare function CensusListPanel({ open, onOpenChange, carded, width, onWidthChange, patients, currentId, onSelectPatient, patientHref, }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    carded: boolean;
    width: number;
    onWidthChange: (width: number) => void;
    patients: CensusListEntry[];
    currentId: string;
    onSelectPatient: (patientId: string) => void;
    patientHref?: (patientId: string) => string | undefined;
}): React.JSX.Element;
export { CensusListPanel, type CensusListEntry };
