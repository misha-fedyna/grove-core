import { PartialType } from '@nestjs/swagger';

import { ApiProperty } from 'common/decorators/api_property.decorator';
import type { Nullable } from 'common/types';
import { Currency, DebtKind } from 'database/generated/enums';

export class CreateDebtRequest {
	@ApiProperty({ type: String, isEmpty: false, maxLength: 100 })
	name: string;

	@ApiProperty({ type: String, enum: DebtKind, enumName: 'DebtKind' })
	kind: DebtKind;

	@ApiProperty({ type: String, enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ type: Number, isInt: true, min: 0, description: 'Balance in minor units' })
	balance: number;

	@ApiProperty({
		type: Number,
		isInt: true,
		min: 0,
		required: false,
		nullable: true,
		description: 'Yearly interest rate in basis points',
	})
	interestRate?: Nullable<number>;

	@ApiProperty({
		type: Number,
		isInt: true,
		min: 0,
		required: false,
		nullable: true,
		description: 'Monthly payment in minor units',
	})
	monthlyPayment?: Nullable<number>;
}

export class UpdateDebtRequest extends PartialType(CreateDebtRequest) {}
