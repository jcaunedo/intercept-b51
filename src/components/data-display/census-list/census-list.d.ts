import * as React from "react";
import { type PatientCensusCardProps } from "@/components/cards/patient-census-card";
type CensusListPatient = {
    id: string;
    name: string;
    location?: string;
    photo?: PatientCensusCardProps["photo"];
    initials?: PatientCensusCardProps["initials"];
    tone?: PatientCensusCardProps["tone"];
    alert?: PatientCensusCardProps["alert"];
    acuity?: PatientCensusCardProps["acuity"];
    trajectory?: PatientCensusCardProps["trajectory"];
    inHospital?: boolean;
};
type CensusListProps = Omit<React.ComponentProps<"ul">, "children"> & {
    patients: CensusListPatient[];
    currentId?: string;
    onSelectPatient?: (patientId: string) => void;
    patientHref?: (patientId: string) => string | undefined;
    emptyText?: string;
};
declare function censusListPosition(patients: CensusListPatient[], currentId?: string): {
    position: number | undefined;
    count: number;
};
declare function CensusList({ patients, currentId, onSelectPatient, patientHref, emptyText, className, ...props }: CensusListProps): React.JSX.Element;
export { CensusList, censusListPosition, type CensusListPatient, type CensusListProps };
