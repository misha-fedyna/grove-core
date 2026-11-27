import { HttpStatus, Injectable } from '@nestjs/common';

import { ApplicationError } from 'common/filters';
import { Nullable } from 'common/types';
import { Currency } from 'database/generated/enums';
import { ExchangeRate } from 'modules/rates/exchange-rate.model';

const NBU_URL = 'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange';
const NBU_TIME_ZONE = 'Europe/Kyiv';
const RATE_CURRENCIES: string[] = [Currency.USD, Currency.EUR];

interface NbuRate {
	cc: string;
	rate: number;
	exchangedate: string;
}

@Injectable()
export class RatesService {
	private cachedRates: ExchangeRate[] = [];
	private cachedDay: Nullable<string> = null;

	public async getCurrent(): Promise<ExchangeRate[]> {
		const today = this.toNbuDay(new Date());
		if (this.cachedRates.length && this.cachedDay === today) {
			return this.cachedRates;
		}

		try {
			this.cachedRates = await this.fetchFromNbu(today);
			this.cachedDay = today;
			return this.cachedRates;
		} catch {
			if (this.cachedRates.length) {
				return this.cachedRates;
			}
			throw new RateUnavailableError();
		}
	}

	private async fetchFromNbu(day: string): Promise<ExchangeRate[]> {
		const response = await fetch(`${NBU_URL}?date=${day}&json`);
		if (!response.ok) {
			throw new Error(`NBU responded with ${response.status}`);
		}

		const nbuRates = (await response.json()) as NbuRate[];
		const rates = nbuRates
			.filter((rate): rate is NbuRate & { cc: Currency } => isRateCurrency(rate.cc))
			.map(rate => new ExchangeRate(rate.cc, rate.rate, this.parseNbuDate(rate.exchangedate)));

		if (rates.length !== RATE_CURRENCIES.length) {
			throw new Error('NBU returned incomplete rates');
		}

		return rates;
	}

	private parseNbuDate(value: string): Date {
		const [day, month, year] = value.split('.').map(Number);
		return new Date(Date.UTC(year, month - 1, day));
	}

	private toNbuDay(date: Date): string {
		return new Intl.DateTimeFormat('en-CA', { timeZone: NBU_TIME_ZONE }).format(date).replaceAll('-', '');
	}
}

function isRateCurrency(code: string): code is Currency {
	return RATE_CURRENCIES.includes(code);
}

export class RateUnavailableError extends ApplicationError {
	static override statusCode = HttpStatus.SERVICE_UNAVAILABLE;
}
