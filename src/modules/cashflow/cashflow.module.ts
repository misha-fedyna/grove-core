import { Module } from '@nestjs/common';

import { CashflowController } from 'modules/cashflow/cashflow.controller';
import { CashflowFormatter } from 'modules/cashflow/cashflow.formatter';
import { CashflowRepository } from 'modules/cashflow/cashflow.repository';
import { CashflowService } from 'modules/cashflow/cashflow.service';
import { DebtsModule } from 'modules/debts/debts.module';
import { ProfileModule } from 'modules/profile/profile.module';
import { RatesModule } from 'modules/rates/rates.module';

@Module({
	imports: [ProfileModule, DebtsModule, RatesModule],
	controllers: [CashflowController],
	providers: [CashflowService, CashflowRepository, CashflowFormatter],
})
export class CashflowModule {}
