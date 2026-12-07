import { CashflowCategory, CashflowType, Currency } from 'database/generated/enums';

export const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
export const DATE_PATTERN = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export const CATEGORY_TYPES: Record<CashflowCategory, CashflowType> = {
	SALARY: CashflowType.INCOME,
	FREELANCE: CashflowType.INCOME,
	RENTAL: CashflowType.INCOME,
	OTHER_INCOME: CashflowType.INCOME,
	HOUSING: CashflowType.EXPENSE,
	FOOD: CashflowType.EXPENSE,
	TRANSPORT: CashflowType.EXPENSE,
	UTILITIES: CashflowType.EXPENSE,
	HEALTH: CashflowType.EXPENSE,
	SHOPPING: CashflowType.EXPENSE,
	LEISURE: CashflowType.EXPENSE,
	OTHER_EXPENSE: CashflowType.EXPENSE,
};

export const toMonthDate = (month: string): Date => new Date(`${month}-01T00:00:00.000Z`);

export const toDayDate = (date: string): Date => new Date(`${date}T00:00:00.000Z`);

export const formatMonth = (date: Date): string => date.toISOString().slice(0, 7);

export const getCurrentMonth = (): string =>
	new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date()).slice(0, 7);

export const formatDay = (date: Date): string => date.toISOString().slice(0, 10);

export const isValidDay = (date: string): boolean => {
	const parsed = toDayDate(date);

	return !Number.isNaN(parsed.getTime()) && formatDay(parsed) === date;
};

export class CashflowRecord {
	constructor(
		public readonly id: string,
		public readonly lineId: string,
		public amount: number,
		public date: string,
	) {}
}

export class CashflowDebtPayments {
	constructor(
		public amount: number,
		public debtsCount: number,
	) {}
}

export class CashflowLine {
	constructor(
		public readonly id: string,
		public readonly profileId: string,
		public type: CashflowType,
		public category: CashflowCategory,
		public name: string,
		public currency: Currency,
		public month: string,
		public records: CashflowRecord[],
	) {}

	public get total(): number {
		return this.records.reduce((sum, record) => sum + record.amount, 0);
	}
}
