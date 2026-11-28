import { Module } from '@nestjs/common';

import { AssetsController } from 'modules/assets/assets.controller';
import { AssetsFormatter } from 'modules/assets/assets.formatter';
import { AssetsRepository } from 'modules/assets/assets.repository';
import { AssetsService } from 'modules/assets/assets.service';
import { ProfileModule } from 'modules/profile/profile.module';

@Module({
	imports: [ProfileModule],
	controllers: [AssetsController],
	providers: [AssetsService, AssetsRepository, AssetsFormatter],
})
export class AssetsModule {}
