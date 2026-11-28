import { AssetKind, Currency } from 'database/generated/enums';

export const AssetCategory = {
	CASH: 'CASH',
	SAVINGS: 'SAVINGS',
	INVESTMENTS: 'INVESTMENTS',
	REAL_ESTATE: 'REAL_ESTATE',
} as const;

export type AssetCategory = (typeof AssetCategory)[keyof typeof AssetCategory];

const CATEGORY_BY_KIND: Record<AssetKind, AssetCategory> = {
	CARD: AssetCategory.CASH,
	CASH: AssetCategory.CASH,
	SAVINGS_ACCOUNT: AssetCategory.SAVINGS,
	TERM_DEPOSIT: AssetCategory.SAVINGS,
	BROKERAGE: AssetCategory.INVESTMENTS,
	BONDS: AssetCategory.INVESTMENTS,
	CRYPTO: AssetCategory.INVESTMENTS,
	APARTMENT: AssetCategory.REAL_ESTATE,
	HOUSE: AssetCategory.REAL_ESTATE,
	LAND: AssetCategory.REAL_ESTATE,
};

export class Asset {
	constructor(
		public readonly id: string,
		public readonly profileId: string,
		public name: string,
		public kind: AssetKind,
		public currency: Currency,
		public balance: number,
	) {}

	public get category(): AssetCategory {
		return CATEGORY_BY_KIND[this.kind];
	}
}
