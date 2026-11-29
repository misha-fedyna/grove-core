import { Nullable } from 'common/types';
import { Currency, DebtKind } from 'database/generated/enums';

export const DebtCategory = {
	CREDIT_CARDS: 'CREDIT_CARDS',
	LOANS: 'LOANS',
	MORTGAGE: 'MORTGAGE',
	PERSONAL: 'PERSONAL',
} as const;

export type DebtCategory = (typeof DebtCategory)[keyof typeof DebtCategory];

const CATEGORY_BY_KIND: Record<DebtKind, DebtCategory> = {
	CREDIT_CARD: DebtCategory.CREDIT_CARDS,
	INSTALLMENTS: DebtCategory.CREDIT_CARDS,
	CONSUMER_LOAN: DebtCategory.LOANS,
	CAR_LOAN: DebtCategory.LOANS,
	STUDENT_LOAN: DebtCategory.LOANS,
	MORTGAGE: DebtCategory.MORTGAGE,
	PERSONAL_LOAN: DebtCategory.PERSONAL,
};

export class Debt {
	constructor(
		public readonly id: string,
		public readonly profileId: string,
		public name: string,
		public kind: DebtKind,
		public currency: Currency,
		public balance: number,
		public interestRate: Nullable<number>,
		public monthlyPayment: Nullable<number>,
	) {}

	public get category(): DebtCategory {
		return CATEGORY_BY_KIND[this.kind];
	}
}
