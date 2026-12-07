import * as React from "react";
import { type PatientCensusCardProps } from "@/components/cards/patient-census-card";
import { type AvatarFallbackProps } from "@/components/data-display/avatar";
type PatientHeaderProps = Omit<React.ComponentProps<"div">, "children"> & Pick<PatientCensusCardProps, "lastName" | "firstName" | "mrn" | "sex" | "age" | "hospital" | "unit" | "room" | "bed" | "tags"> & {
    account?: string;
    icuStay?: string;
    acuity?: PatientCensusCardProps["acuity"];
    trajectory?: PatientCensusCardProps["trajectory"];
    clinicalStatus?: PatientHeaderClinicalStatus;
    recentAlerts?: {
        count: number;
        period: string;
    };
    alert?: PatientCensusCardProps["alert"];
    alertCounts?: PatientHeaderAlertCounts;
    onViewAlerts?: () => void;
    alertsOpen?: boolean;
    onOpenLiveFeed?: () => void;
    liveFeedOpen?: boolean;
    photo?: string;
    initials?: string;
    tone?: AvatarFallbackProps["tone"];
    details?: string[];
    variant?: PatientHeaderVariant;
    headingLevel?: "h1" | "h2";
    actions?: React.ReactNode;
    onViewScore?: () => void;
};
type PatientHeaderVariant = "default" | "minimized";
type PatientHeaderAlertSeverity = "critical" | "high" | "medium" | "low";
type PatientHeaderAlertCounts = Partial<Record<PatientHeaderAlertSeverity, number>>;
type PatientHeaderClinicalStatusValue = "improving" | "stable" | "deteriorating" | "insufficient-data";
type PatientHeaderClinicalStatus = {
    status: PatientHeaderClinicalStatusValue;
    assessedAt?: string;
};
declare function PatientHeader({ lastName, firstName, mrn, account, icuStay, sex, age, hospital, unit, room, bed, alert, alertCounts, acuity, trajectory, clinicalStatus, recentAlerts, onViewScore: _onViewScore, onViewAlerts, alertsOpen, onOpenLiveFeed: _onOpenLiveFeed, liveFeedOpen: _liveFeedOpen, tags, photo, initials, tone, details, headingLevel, variant, actions, className, ...props }: PatientHeaderProps): React.JSX.Element;
export { PatientHeader, type PatientHeaderAlertCounts, type PatientHeaderClinicalStatus, type PatientHeaderClinicalStatusValue, type PatientHeaderProps, type PatientHeaderVariant, };
