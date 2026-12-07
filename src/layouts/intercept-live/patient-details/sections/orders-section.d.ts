import * as React from "react";
type OrderRecommendationKind = "sepsis-bundle" | "electrolyte" | "vent-order" | "glucose" | "care-pathway";
type OrderRecommendationOutcome = {
    kind: "taken";
    at: string;
    by: string;
    modified?: string;
    writeBack?: {
        status: "sent" | "signed";
        by?: string;
        at: string;
    };
} | {
    kind: "declined";
    at: string;
    by: string;
    rationale?: string;
} | {
    kind: "elapsed";
    at: string;
};
type OrderRecommendation = {
    id: string;
    agent: string;
    kind: OrderRecommendationKind;
    title: string;
    order: string;
    dueAt?: string;
    reason: string;
    evidence: {
        label: string;
        source: string;
        at: string;
    }[];
    protocol: {
        kind: "hospital" | "intercept" | "sep-1" | "glycemic";
        name: string;
    };
    suggestedAt: string;
    needsCosign?: boolean;
    outcome?: OrderRecommendationOutcome;
};
type OrderAgentCheck = {
    agent: string;
    result: string;
    detail: string;
    at: string;
};
type ActiveOrder = {
    id: string;
    type: "medication" | "lab" | "imaging" | "respiratory" | "nursing" | "diet";
    name: string;
    details: string;
    orderedBy: string;
    orderedAt: string;
    status: string;
};
type PatientOrders = {
    hospital: string;
    source: string;
    updatedAt: string;
    writeBack: boolean;
    supervisor?: string;
    recommendations: OrderRecommendation[];
    checks?: OrderAgentCheck[];
    active: ActiveOrder[];
};
type OrderRecommendationAction = {
    type: "accept";
} | {
    type: "modify";
    order: string;
} | {
    type: "decline";
    rationale: string;
};
type OrdersSectionProps = {
    orders: PatientOrders;
    role?: "intensivist" | "app" | "rn";
    onRecommendationAction?: (recommendationId: string, action: OrderRecommendationAction) => void;
};
declare function OrdersSection({ orders, role, onRecommendationAction }: OrdersSectionProps): React.JSX.Element;
export { OrdersSection, type ActiveOrder, type OrderAgentCheck, type OrderRecommendation, type OrderRecommendationAction, type OrderRecommendationKind, type OrderRecommendationOutcome, type OrdersSectionProps, type PatientOrders, };
