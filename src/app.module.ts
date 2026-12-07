import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';

import { AuthGuard } from 'common/auth/auth.guard';
import { ApplicationErrorFilter } from 'common/filters';
import configuration from 'config/configuration';
import { PrismaModule } from 'database/prisma.module';
import { AssetsModule } from 'modules/assets/assets.module';
import { CashflowModule } from 'modules/cashflow/cashflow.module';
import { DebtsModule } from 'modules/debts/debts.module';
import { ProfileModule } from 'modules/profile/profile.module';
import { RatesModule } from 'modules/rates/rates.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [configuration],
		}),
		PrismaModule,
		ProfileModule,
		RatesModule,
		AssetsModule,
		DebtsModule,
		CashflowModule,
	],
	providers: [
		{ provide: APP_GUARD, useClass: AuthGuard },
		{ provide: APP_FILTER, useClass: ApplicationErrorFilter },
	],
})
export class AppModule {}
