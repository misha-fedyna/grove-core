import { PartialType } from '@nestjs/swagger';

import { ApiProperty } from 'common/decorators/api_property.decorator';
import { AssetKind, Currency } from 'database/generated/enums';

export class CreateAssetRequest {
	@ApiProperty({ type: String, isEmpty: false, maxLength: 100 })
	name: string;

	@ApiProperty({ type: String, enum: AssetKind, enumName: 'AssetKind' })
	kind: AssetKind;

	@ApiProperty({ type: String, enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ type: Number, isInt: true, min: 0, description: 'Balance in minor units' })
	balance: number;
}

export class UpdateAssetRequest extends PartialType(CreateAssetRequest) {}
