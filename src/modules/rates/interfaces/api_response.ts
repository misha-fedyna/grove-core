import { ApiProperty } from '@nestjs/swagger';

import { Currency } from 'database/generated/enums';

export class ExchangeRateResponse {
	@ApiProperty({ enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty()
	rate: number;

	@ApiProperty({ format: 'date' })
	date: string;
}
