
import { Module } from '@nestjs/common';

import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';
import { MembershipsController } from '../memberships/memberships.controller';

@Module({
    controllers: [
        CommunitiesController,
        MembershipsController,
    ],
    providers: [
        CommunitiesService,
    ],
    exports: [
        CommunitiesService,
    ],
})
export class CommunitiesModule {}
