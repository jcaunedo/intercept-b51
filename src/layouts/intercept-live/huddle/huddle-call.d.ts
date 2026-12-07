import * as React from "react";
import { type AvatarFallbackProps } from "@/components/data-display/avatar";
type HuddlePerson = {
    name: string;
    role?: string;
    initials: string;
    photo?: string;
    tone?: AvatarFallbackProps["tone"];
    presence?: "online" | "away" | "offline";
};
type HuddlePatient = {
    id: string;
    name: string;
    location?: string;
    initials?: string;
    photo?: string;
    tone?: AvatarFallbackProps["tone"];
};
type HuddleInvite = {
    person: HuddlePerson;
    patient?: HuddlePatient;
    key: number;
};
type HuddleCallProps = {
    invite: HuddleInvite;
    team: HuddlePerson[];
    minimized: boolean;
    onMinimizedChange: (minimized: boolean) => void;
    onEnd: () => void;
    onAdd?: (person: HuddlePerson) => void;
    onChat?: (person: HuddlePerson, patient?: HuddlePatient) => void;
    miniLeft?: number;
};
declare function joinNames(names: string[]): string;
declare function HuddleCall({ invite, team, minimized, onMinimizedChange, onEnd, onAdd, onChat, miniLeft, }: HuddleCallProps): React.JSX.Element;
export { HuddleCall, joinNames, type HuddleCallProps, type HuddleInvite, type HuddlePatient, type HuddlePerson };
