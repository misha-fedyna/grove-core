import { Injectable } from '@nestjs/common';

import { ExchangeRate } from 'modules/rates/exchange-rate.model';
import { ExchangeRateResponse } from 'modules/rates/interfaces/api_response';

@Injectable()
export class RatesFormatter {
	public toExchangeRateResponse(rate: ExchangeRate): ExchangeRateResponse {
		return {
			currency: rate.currency,
			rate: rate.rate,
			date: rate.date.toISOString().slice(0, 10),
		};
	}

	public toExchangeRatesResponse(rates: ExchangeRate[]): ExchangeRateResponse[] {
		return rates.map(rate => this.toExchangeRateResponse(rate));
	}
}
