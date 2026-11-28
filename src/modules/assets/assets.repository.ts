import { Injectable } from '@nestjs/common';

import { Nullable } from 'common/types';
import type { Asset as AssetRecord } from 'database/generated/client';
import { AssetKind, Currency } from 'database/generated/enums';
import { PrismaService } from 'database/prisma.service';
import { Asset } from 'modules/assets/asset.model';
import { UpdateAssetRequest } from 'modules/assets/interfaces/api_request';

@Injectable()
export class AssetsRepository {
	constructor(private readonly prisma: PrismaService) {}

	public async findAllByProfile(profileId: string): Promise<Asset[]> {
		const records = await this.prisma.asset.findMany({ where: { profileId }, orderBy: { createdAt: 'asc' } });

		return records.map(record => this.toModel(record));
	}

	public async findById(id: string, profileId: string): Promise<Nullable<Asset>> {
		const record = await this.prisma.asset.findFirst({ where: { id, profileId } });

		return record ? this.toModel(record) : null;
	}

	public async create(
		profileId: string,
		name: string,
		kind: AssetKind,
		currency: Currency,
		balance: number,
	): Promise<Asset> {
		const record = await this.prisma.asset.create({
			data: { profileId, name, kind, currency, balance: BigInt(balance) },
		});

		return this.toModel(record);
	}

	public async update(id: string, data: UpdateAssetRequest): Promise<Asset> {
		const record = await this.prisma.asset.update({
			where: { id },
			data: {
				name: data.name,
				kind: data.kind,
				currency: data.currency,
				balance: data.balance === undefined ? undefined : BigInt(data.balance),
			},
		});
		return this.toModel(record);
	}

	public async delete(id: string): Promise<void> {
		await this.prisma.asset.delete({ where: { id } });
	}

	private toModel(record: AssetRecord): Asset {
		return new Asset(record.id, record.profileId, record.name, record.kind, record.currency, Number(record.balance));
	}
}
