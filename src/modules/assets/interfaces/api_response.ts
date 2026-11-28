import { ApiProperty } from '@nestjs/swagger';

import { AssetKind, Currency } from 'database/generated/enums';
import { AssetCategory } from 'modules/assets/asset.model';

export class AssetResponse {
	@ApiProperty()
	id: string;

	@ApiProperty()
	name: string;

	@ApiProperty({ enum: AssetKind, enumName: 'AssetKind' })
	kind: AssetKind;

	@ApiProperty({ enum: AssetCategory, enumName: 'AssetCategory' })
	category: AssetCategory;

	@ApiProperty({ enum: Currency, enumName: 'Currency' })
	currency: Currency;

	@ApiProperty({ description: 'Balance in minor units' })
	balance: number;
}
