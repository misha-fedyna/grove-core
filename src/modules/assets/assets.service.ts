import { HttpStatus, Injectable } from '@nestjs/common';

import { AuthUser } from 'common/auth/auth-user.interface';
import { ApplicationError } from 'common/filters';
import { Asset } from 'modules/assets/asset.model';
import { AssetsRepository } from 'modules/assets/assets.repository';
import { CreateAssetRequest, UpdateAssetRequest } from 'modules/assets/interfaces/api_request';
import { ProfileService } from 'modules/profile/profile.service';

@Injectable()
export class AssetsService {
	constructor(
		private readonly assetsRepository: AssetsRepository,
		private readonly profileService: ProfileService,
	) {}

	public async getAll(user: AuthUser): Promise<Asset[]> {
		const assets = this.assetsRepository.findAllByProfile(user.id);

		return assets;
	}

	public async create(user: AuthUser, request: CreateAssetRequest): Promise<Asset> {
		const currentUser = await this.profileService.getOrCreate(user);

		return this.assetsRepository.create(currentUser.id, request.name, request.kind, request.currency, request.balance);
	}

	public async update(user: AuthUser, id: string, request: UpdateAssetRequest): Promise<Asset> {
		const asset = await this.assetsRepository.findById(id, user.id);
		if (!asset) {
			throw new AssetNotFoundError();
		}

		return this.assetsRepository.update(asset.id, request);
	}

	public async delete(user: AuthUser, id: string): Promise<void> {
		const asset = await this.assetsRepository.findById(id, user.id);

		if (!asset) {
			throw new AssetNotFoundError();
		}

		await this.assetsRepository.delete(asset.id);
	}
}

export class AssetNotFoundError extends ApplicationError {
	static override statusCode = HttpStatus.NOT_FOUND;
}
