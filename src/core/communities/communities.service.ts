
import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { Community } from './community.type';
import { CreateCommunityDto } from './dto/create-community.dto';

export interface InMemoryMembership {
    id: string;
    userId: string;
    communityId: string;
    role: string;
    joinedAt: Date;
}

@Injectable()
export class CommunitiesService {
    // Temporary in-memory storage for communities
    private communities: Community[] = [];

    // Temporary in-memory storage for memberships
    private memberships: InMemoryMembership[] = [];

    // Create a new community
    create(dto: CreateCommunityDto, userId: string): Community {
        const community: Community = {
            id: randomUUID(),
            name: dto.name.trim(),
            description: dto.description.trim(),
            type: dto.type,
            createdAt: new Date(),
        };

        this.communities.push(community);

        // The creator becomes an admin of the community
        this.memberships.push({
            id: randomUUID(),
            userId,
            communityId: community.id,
            role: 'admin',
            joinedAt: new Date(),
        });

        return community;
    }

    // Retrieve all communities or search by name
    findAll(search?: string): Community[] {
        if (!search || !search.trim()) {
            return this.communities;
        }

        const searchTerm = search.trim().toLowerCase();

        return this.communities.filter((community) =>
            community.name.toLowerCase().includes(searchTerm),
        );
    }

    // Retrieve one community using its ID
    findOne(id: string): Community {
        const community = this.communities.find(
            (item) => item.id === id,
        );

        if (!community) {
            throw new NotFoundException('Community not found');
        }

        return community;
    }

    // Retrieve all memberships
    findAllMemberships(): InMemoryMembership[] {
        return this.memberships;
    }

    // Join an existing community
    join(communityId: string, userId: string): InMemoryMembership {
        this.findOne(communityId);

        const existingMembership = this.memberships.find(
            (membership) =>
                membership.communityId === communityId &&
                membership.userId === userId,
        );

        if (existingMembership) {
            throw new ConflictException(
                'You are already a member of this community.',
            );
        }

        const membership: InMemoryMembership = {
            id: randomUUID(),
            userId,
            communityId,
            role: 'member',
            joinedAt: new Date(),
        };

        this.memberships.push(membership);

        return membership;
    }

    // Retrieve memberships of one user
    findMembershipsByUser(userId: string) {
        return this.memberships.filter((m) => m.userId === userId);
    }
}
