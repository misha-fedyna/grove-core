import { ApiProperty } from '@nestjs/swagger';

export class ExchangeRateResponse {
	@ApiProperty()
	currency: string;

	@ApiProperty()
	rate: number;

	@ApiProperty({ format: 'date' })
	date: string;
}
