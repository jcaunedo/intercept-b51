import * as React from "react";
import { type AvatarFallbackProps } from "@/components/data-display/avatar";
type AskInterceptPatientAvatar = {
    photo?: string;
    initials?: string;
    tone?: AvatarFallbackProps["tone"];
};
type AskInterceptContext = {
    page: string;
    patientName?: string;
    patientAvatar?: AskInterceptPatientAvatar;
    patientTags?: string[];
    openPatientId?: string;
    shiftEndsAt?: string;
};
type AskInterceptPatientList = {
    title: string;
    patients: {
        id: string;
        name: string;
        detail?: string;
        photo?: string;
        initials?: string;
        tone?: AvatarFallbackProps["tone"];
    }[];
};
type AskInterceptAvatar = {
    id?: string;
    photo?: string;
    initials?: string;
    tone?: AvatarFallbackProps["tone"];
    detail?: string;
};
type AskInterceptAnswer = {
    text: string;
    sources?: string[];
    lists?: Record<string, AskInterceptPatientList>;
    avatars?: Record<string, AskInterceptAvatar>;
    followAlerts?: boolean;
    actions?: AskInterceptAction[];
    more?: string;
};
type AskInterceptAction = {
    label: string;
} & ({
    type: "open-patient";
    patientId: string;
} | {
    type: "open-alert";
    patientId: string;
    alertId: string;
} | {
    type: "ask";
    question: string;
});
type AskInterceptResponder = (question: string, context: AskInterceptContext) => AskInterceptAnswer;
type AskInterceptNotice = AskInterceptAnswer & {
    id: string;
};
declare function AskInterceptPanel({ open, onOpenChange, carded, width, onWidthChange, context, respond, notice, onRemovePatientContext, opener, onOpenPatient, onOpenAlert, }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    carded: boolean;
    width: number;
    onWidthChange: (width: number) => void;
    context: AskInterceptContext;
    respond?: AskInterceptResponder;
    notice?: AskInterceptNotice;
    onRemovePatientContext?: () => void;
    opener?: {
        id: string;
        question: string;
    };
    onOpenPatient?: (patientId: string) => void;
    onOpenAlert?: (patientId: string, alertId: string) => void;
}): React.JSX.Element;
export { AskInterceptPanel, type AskInterceptAction, type AskInterceptAnswer, type AskInterceptAvatar, type AskInterceptContext, type AskInterceptNotice, type AskInterceptPatientAvatar, type AskInterceptPatientList, type AskInterceptResponder, };
