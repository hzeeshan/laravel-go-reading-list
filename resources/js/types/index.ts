export interface User {
    id: number;
    name: string;
    email: string;
}

export interface SavedLink {
    id: number;
    url: string;
    title: string;
    note: string | null;
    read_at: string | null;
    created_at: string;
}

export interface SharedProps {
    [key: string]: unknown;
    name: string;
    auth: { user: User | null };
}
