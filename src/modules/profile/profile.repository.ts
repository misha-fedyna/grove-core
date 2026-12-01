import { Injectable } from '@nestjs/common';

import type { Profile as ProfileRecord } from 'database/generated/client';
import { PrismaService } from 'database/prisma.service';
import { UpdateProfileRequest } from 'modules/profile/interfaces/api_request';
import { Profile } from 'modules/profile/profile.model';

@Injectable()
export class ProfileRepository {
	constructor(private readonly prisma: PrismaService) {}

	public async findById(id: string): Promise<Profile | null> {
		const record = await this.prisma.profile.findUnique({ where: { id } });
		return record ? this.toModel(record) : null;
	}

	public async create(id: string, firstName: string, lastName: string): Promise<Profile> {
		const record = await this.prisma.profile.upsert({
			where: { id },
			create: { id, firstName, lastName },
			update: {},
		});
		return this.toModel(record);
	}

	public async update(id: string, data: UpdateProfileRequest): Promise<Profile> {
		const record = await this.prisma.profile.update({
			where: { id },
			data: {
				firstName: data.firstName,
				lastName: data.lastName,
			},
		});

		return this.toModel(record);
	}

	private toModel(record: ProfileRecord): Profile {
		return new Profile(record.id, record.firstName, record.lastName);
	}
}
