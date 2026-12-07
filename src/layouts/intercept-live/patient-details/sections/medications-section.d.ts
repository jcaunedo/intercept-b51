import * as React from "react";
type MedicationProvenance = {
    source: string;
    updatedAt: string;
};
type ContinuousMedication = MedicationProvenance & {
    drug: string;
    concentration?: string;
    orderedRate?: string;
    titration?: string;
    pumpRate?: string;
    change?: {
        direction: "up" | "down";
        from: string;
        at: string;
    };
};
type ScheduledMedication = MedicationProvenance & {
    drug: string;
    dose: string;
    route: string;
    frequency: string;
    indication?: string;
    lastGivenAt?: string;
    nextDueAt?: string;
};
type PrnMedication = MedicationProvenance & {
    drug: string;
    dose: string;
    route: string;
    frequency: string;
    indication?: string;
    lastGivenAt?: string;
    givenLast24h: number;
};
type PatientMedications = {
    hospital: string;
    updatedAt: string;
    continuous: ContinuousMedication[];
    scheduled: ScheduledMedication[];
    prn: PrnMedication[];
};
type MedicationsSectionProps = {
    medications: PatientMedications;
    onShowPumpValues?: (drug: string) => void;
};
declare function MedicationsSection({ medications, onShowPumpValues }: MedicationsSectionProps): React.JSX.Element;
export { MedicationsSection, type ContinuousMedication, type MedicationProvenance, type MedicationsSectionProps, type PatientMedications, type PrnMedication, type ScheduledMedication, };
