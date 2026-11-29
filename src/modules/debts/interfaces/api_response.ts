import { ApiProperty } from '@nestjs/swagger';

import type { Nullable } from 'common/types';
import { DebtKind, Currency } from 'database/generated/enums';
import { DebtCategory } from 'modules/debts/debt.model';

export class DebtResponse {
	@ApiProperty()
	id: string;

	@ApiProperty()
	name: string;

	@ApiProperty({ enum: DebtKind, enumName: 'DebtKind' })
	kind: DebtKind;

	@ApiProperty({ enum: DebtCategory, enumName: 'DebtCategory' })
	category: DebtCategory;

	@ApiProperty({ enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ description: 'Balance in minor units' })
	balance: number;

	@ApiProperty({ type: Number, nullable: true, description: 'Yearly interest rate in basis points' })
	interestRate: Nullable<number>;

	@ApiProperty({ type: Number, nullable: true, description: 'Monthly payment in minor units' })
	monthlyPayment: Nullable<number>;
}
