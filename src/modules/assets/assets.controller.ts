import { Controller, Get, HttpStatus, Post, Body, Patch, Param, ParseUUIDPipe, HttpCode, Delete } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import type { AuthUser } from 'common/auth/auth-user.interface';
import { CurrentUser } from 'common/auth/current-user.decorator';
import { AssetsFormatter } from 'modules/assets/assets.formatter';
import { AssetsService } from 'modules/assets/assets.service';
import { CreateAssetRequest, UpdateAssetRequest } from 'modules/assets/interfaces/api_request';
import { AssetResponse } from 'modules/assets/interfaces/api_response';

@Controller('assets')
@ApiTags('Assets')
@ApiBearerAuth()
export class AssetsController {
	constructor(
		private readonly assetsService: AssetsService,
		private readonly assetsFormatter: AssetsFormatter,
	) {}

	@Get()
	@ApiResponse({ status: HttpStatus.OK, type: [AssetResponse] })
	public async getAssets(@CurrentUser() user: AuthUser): Promise<AssetResponse[]> {
		const assets = await this.assetsService.getAll(user);

		return this.assetsFormatter.toAssetsResponse(assets);
	}

	@Post()
	@ApiResponse({ status: HttpStatus.CREATED, type: AssetResponse })
	public async createAsset(@CurrentUser() user: AuthUser, @Body() body: CreateAssetRequest): Promise<AssetResponse> {
		const asset = await this.assetsService.create(user, body);

		return this.assetsFormatter.toAssetResponse(asset);
	}

	@Patch(':id')
	@ApiResponse({ status: HttpStatus.OK, type: AssetResponse })
	public async updateAsset(
		@CurrentUser() user: AuthUser,
		@Param('id', ParseUUIDPipe) id: string,
		@Body() body: UpdateAssetRequest,
	): Promise<AssetResponse> {
		const asset = await this.assetsService.update(user, id, body);

		return this.assetsFormatter.toAssetResponse(asset);
	}

	@Delete(':id')
	@HttpCode(HttpStatus.NO_CONTENT)
	@ApiResponse({ status: HttpStatus.NO_CONTENT })
	public async deleteAsset(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string): Promise<void> {
		await this.assetsService.delete(user, id);
	}
}
