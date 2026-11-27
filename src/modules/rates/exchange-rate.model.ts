import { Currency } from 'database/generated/enums';

export class ExchangeRate {
	constructor(
		public readonly currency: Currency,
		public readonly rate: number,
		public readonly date: Date,
	) {}
}
