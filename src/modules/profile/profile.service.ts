import { Injectable, HttpStatus } from '@nestjs/common';

import type { AuthUser } from 'common/auth/auth-user.interface';
import { ApplicationError } from 'common/filters';
import { UpdateProfileRequest } from 'modules/profile/interfaces/api_request';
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

	public async update(user: AuthUser, request: UpdateProfileRequest): Promise<Profile> {
		const profile = await this.profileRepository.findById(user.id);

		if (!profile) {
			throw new ProfileNotFoundError();
		}

		return this.profileRepository.update(profile.id, request);
	}
}

export class ProfileNotFoundError extends ApplicationError {
	static override statusCode = HttpStatus.NOT_FOUND;
}
