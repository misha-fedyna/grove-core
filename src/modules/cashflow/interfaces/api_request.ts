import { PartialType, PickType } from '@nestjs/swagger';
import { Matches } from 'class-validator';

import { ApiProperty } from 'common/decorators/api_property.decorator';
import { CashflowCategory, CashflowType, Currency } from 'database/generated/enums';
import { DATE_PATTERN, MONTH_PATTERN } from 'modules/cashflow/cashflow.model';

export class CashflowMonthQuery {
	@ApiProperty({ type: String, description: 'Month in YYYY-MM format' })
	@Matches(MONTH_PATTERN)
	month: string;
}

export class CreateCashflowRecordRequest {
	@ApiProperty({ type: Number, isInt: true, min: 1, description: 'Amount in minor units' })
	amount: number;

	@ApiProperty({ type: String, description: 'Date in YYYY-MM-DD format' })
	@Matches(DATE_PATTERN)
	date: string;
}

export class CreateCashflowLineRequest extends CreateCashflowRecordRequest {
	@ApiProperty({ type: String, enum: CashflowType, enumName: 'CashflowType' })
	type: CashflowType;

	@ApiProperty({ type: String, enum: CashflowCategory, enumName: 'CashflowCategory' })
	category: CashflowCategory;

	@ApiProperty({ type: String, isEmpty: false, maxLength: 100 })
	name: string;

	@ApiProperty({ type: String, enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ type: String, description: 'Month in YYYY-MM format' })
	@Matches(MONTH_PATTERN)
	month: string;
}

export class UpdateCashflowLineRequest extends PartialType(PickType(CreateCashflowLineRequest, ['name', 'category'])) {}

export class CopyCashflowMonthRequest {
	@ApiProperty({ type: String, description: 'Source month in YYYY-MM format' })
	@Matches(MONTH_PATTERN)
	from: string;

	@ApiProperty({ type: String, description: 'Target month in YYYY-MM format' })
	@Matches(MONTH_PATTERN)
	to: string;
}
