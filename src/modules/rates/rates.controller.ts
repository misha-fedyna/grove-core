import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

import { Public } from 'common/auth/public.decorator';
import { ExchangeRateResponse } from 'modules/rates/interfaces/api_response';
import { RatesFormatter } from 'modules/rates/rates.formatter';
import { RatesService } from 'modules/rates/rates.service';

@Controller('rates')
@ApiTags('Rates')
export class RatesController {
	constructor(
		private readonly ratesService: RatesService,
		private readonly ratesFormatter: RatesFormatter,
	) {}

	@Get('/current')
	@Public()
	@ApiResponse({ status: HttpStatus.OK, type: [ExchangeRateResponse] })
	public async getCurrentRate(): Promise<ExchangeRateResponse[]> {
		const rates = await this.ratesService.getCurrent();
		return this.ratesFormatter.toExchangeRatesResponse(rates);
	}
}
