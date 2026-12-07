import { Module } from '@nestjs/common';

import { DebtsController } from 'modules/debts/debts.controller';
import { DebtsFormatter } from 'modules/debts/debts.formatter';
import { DebtsRepository } from 'modules/debts/debts.repository';
import { DebtsService } from 'modules/debts/debts.service';
import { ProfileModule } from 'modules/profile/profile.module';

@Module({
	imports: [ProfileModule],
	controllers: [DebtsController],
	providers: [DebtsService, DebtsRepository, DebtsFormatter],
	exports: [DebtsService],
})
export class DebtsModule {}
