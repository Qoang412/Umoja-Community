
import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
    Req,
    UseGuards,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

interface AuthenticatedRequest {
    user: {
        userId: string;
        email: string;
    };
}

@Controller('api/communities')
export class CommunitiesController {
    constructor(
        private readonly communitiesService: CommunitiesService,
    ) {}

    // GET /api/communities
    // GET /api/communities?search=technology
    @Get()
    findAll(@Query('search') search?: string) {
        return this.communitiesService.findAll(search);
    }

    // GET /api/communities/:id
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.communitiesService.findOne(id);
    }

    // POST /api/communities
    // Requires user authentication
    @UseGuards(JwtAuthGuard)
    @Post()
    create(
        @Body() dto: CreateCommunityDto,
        @Req() request: AuthenticatedRequest,
    ) {
        return this.communitiesService.create(
            dto,
            request.user.userId,
        );
    }

    // POST /api/communities/:id/members
    // Requires user authentication
    @UseGuards(JwtAuthGuard)
    @Post(':id/members')
    join(
        @Param('id') id: string,
        @Req() request: AuthenticatedRequest,
    ) {
        return this.communitiesService.join(
            id,
            request.user.userId,
        );
    }
}
