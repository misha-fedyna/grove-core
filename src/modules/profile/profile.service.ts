import { Injectable } from '@nestjs/common';

import type { AuthUser } from 'common/auth/auth-user.interface';
import type { Profile } from 'modules/profile/profile.model';
import { ProfileRepository } from 'modules/profile/profile.repository';

@Injectable()
export class ProfileService {
	constructor(private readonly profileRepository: ProfileRepository) {}

	public async getOrCreate(user: AuthUser): Promise<Profile> {
		const profile = await this.profileRepository.findById(user.id);
		if (profile) {
			return profile;
		}
		return this.profileRepository.create(user.id, user.firstName ?? '', user.lastName ?? '');
	}
}
