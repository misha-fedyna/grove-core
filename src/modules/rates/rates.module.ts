import { Module } from '@nestjs/common';

import { RatesController } from 'modules/rates/rates.controller';
import { RatesFormatter } from 'modules/rates/rates.formatter';
import { RatesService } from 'modules/rates/rates.service';

@Module({
	controllers: [RatesController],
	providers: [RatesService, RatesFormatter],
	exports: [RatesService],
})
export class RatesModule {}
