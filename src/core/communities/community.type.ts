export interface Community {
    id: string;
    name: string;
    description: string;
    type: string;
    createdAt: Date;
}

export interface CreateCommunityInput {
    name: string;
    description: string;
    type: string;
}
