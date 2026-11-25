export class ExchangeRate {
	constructor(
		public readonly currency: string,
		public readonly rate: number,
		public readonly date: Date,
	) {}
}
