import { Module } from '@nestjs/common';

import { ProfileController } from 'modules/profile/profile.controller';
import { ProfileFormatter } from 'modules/profile/profile.formatter';
import { ProfileRepository } from 'modules/profile/profile.repository';
import { ProfileService } from 'modules/profile/profile.service';

@Module({
	controllers: [ProfileController],
	providers: [ProfileService, ProfileRepository, ProfileFormatter],
	exports: [ProfileService],
})
export class ProfileModule {}
