import { Injectable } from '@nestjs/common';

import { Asset } from 'modules/assets/asset.model';
import { AssetResponse } from 'modules/assets/interfaces/api_response';

@Injectable()
export class AssetsFormatter {
	public toAssetResponse(asset: Asset): AssetResponse {
		return {
			id: asset.id,
			name: asset.name,
			kind: asset.kind,
			category: asset.category,
			currency: asset.currency,
			balance: asset.balance,
		};
	}

	public toAssetsResponse(assets: Asset[]): AssetResponse[] {
		return assets.map(asset => this.toAssetResponse(asset));
	}
}
