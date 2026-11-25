import { HttpStatus, Injectable } from '@nestjs/common';

import { ApplicationError } from 'common/filters';
import { Nullable } from 'common/types';
import { ExchangeRate } from 'modules/rates/exchange-rate.model';

const NBU_URL = 'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange';
const RATE_CURRENCY = 'USD';
const NBU_TIME_ZONE = 'Europe/Kyiv';

interface NbuRate {
	cc: string;
	rate: number;
	exchangedate: string;
}

@Injectable()
export class RatesService {
	private cachedRate: Nullable<ExchangeRate> = null;
	private cachedDay: Nullable<string> = null;

	public async getCurrent(): Promise<ExchangeRate> {
		const today = this.toNbuDay(new Date());
		if (this.cachedRate && this.cachedDay === today) {
			return this.cachedRate;
		}

		try {
			this.cachedRate = await this.fetchFromNbu(today);
			this.cachedDay = today;
			return this.cachedRate;
		} catch {
			if (this.cachedRate) {
				return this.cachedRate;
			}
			throw new RateUnavailableError();
		}
	}

	private async fetchFromNbu(day: string): Promise<ExchangeRate> {
		const response = await fetch(`${NBU_URL}?valcode=${RATE_CURRENCY}&date=${day}&json`);
		if (!response.ok) {
			throw new Error(`NBU responded with ${response.status}`);
		}

		const [nbuRate] = (await response.json()) as NbuRate[];
		if (!nbuRate) {
			throw new Error('NBU returned no rate');
		}

		return new ExchangeRate(nbuRate.cc, nbuRate.rate, this.parseNbuDate(nbuRate.exchangedate));
	}

	private parseNbuDate(value: string): Date {
		const [day, month, year] = value.split('.').map(Number);
		return new Date(Date.UTC(year, month - 1, day));
	}

	private toNbuDay(date: Date): string {
		return new Intl.DateTimeFormat('en-CA', { timeZone: NBU_TIME_ZONE }).format(date).replaceAll('-', '');
	}
}

export class RateUnavailableError extends ApplicationError {
	static override statusCode = HttpStatus.SERVICE_UNAVAILABLE;
}
