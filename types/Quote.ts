export type QuoteType =
    | "refresh"
    | "standard"
    | "complete"
    | "interior";

export type QuoteStatus =
    | "new"
    | "sent"
    | "accepted"
    | "rejected";

export type Quote = {
    id: number;
    name: string;
    email: string;
    phone: string;
    area: number;
    rooms: number;
    type: QuoteType;
    price: number;
    debrisRemoval: boolean;
    vehicleModel?: string | null;
    paintCondition?: string | null;
    created_at: string;
    status: QuoteStatus;
    notes: string | null;
    nextContact: string | null;
    lastContactAt: string | null;
};