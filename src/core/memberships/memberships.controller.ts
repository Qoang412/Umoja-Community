import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { CommunitiesService } from '../communities/communities.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

interface AuthenticatedRequest {
    user: {
        userId: string;
        email: string;
    };
}

@Controller('api/memberships')
export class MembershipsController {
    constructor(private readonly communitiesService: CommunitiesService) {}

    // GET /api/memberships
    // Returns only the logged-in user's memberships
    @UseGuards(JwtAuthGuard)
    @Get()
    findMine(@Req() request: AuthenticatedRequest) {
        return this.communitiesService.findMembershipsByUser(request.user.userId);
    }
}
