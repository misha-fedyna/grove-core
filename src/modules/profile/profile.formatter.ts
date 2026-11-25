import { Injectable } from '@nestjs/common';

import { ProfileResponse } from 'modules/profile/interfaces/api_response';
import { Profile } from 'modules/profile/profile.model';

@Injectable()
export class ProfileFormatter {
	public toProfileResponse(profile: Profile, email?: string): ProfileResponse {
		return {
			id: profile.id,
			email,
			fullName: profile.fullName,
			firstName: profile.firstName,
			lastName: profile.lastName,
		};
	}
}
