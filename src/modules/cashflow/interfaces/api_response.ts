import { ApiProperty } from '@nestjs/swagger';

import { CashflowCategory, CashflowType, Currency } from 'database/generated/enums';

export class CashflowRecordResponse {
	@ApiProperty()
	id: string;

	@ApiProperty({ description: 'Amount in minor units' })
	amount: number;

	@ApiProperty({ description: 'Date in YYYY-MM-DD format' })
	date: string;
}

export class CashflowDebtPaymentsResponse {
	@ApiProperty({ description: 'Monthly debt payments in UAH minor units' })
	amount: number;

	@ApiProperty({ description: 'Number of debts with a monthly payment' })
	debtsCount: number;
}

export class CashflowLineResponse {
	@ApiProperty()
	id: string;

	@ApiProperty({ enum: CashflowType, enumName: 'CashflowType' })
	type: CashflowType;

	@ApiProperty({ enum: CashflowCategory, enumName: 'CashflowCategory' })
	category: CashflowCategory;

	@ApiProperty()
	name: string;

	@ApiProperty({ enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ description: 'Month in YYYY-MM format' })
	month: string;

	@ApiProperty({ description: 'Sum of records in minor units' })
	total: number;

	@ApiProperty({ type: [CashflowRecordResponse] })
	records: CashflowRecordResponse[];
}
