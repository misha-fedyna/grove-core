import { Body, Controller, Get, HttpStatus, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import type { AuthUser } from 'common/auth/auth-user.interface';
import { CurrentUser } from 'common/auth/current-user.decorator';
import { UpdateProfileRequest } from 'modules/profile/interfaces/api_request';
import { ProfileResponse } from 'modules/profile/interfaces/api_response';
import { ProfileFormatter } from 'modules/profile/profile.formatter';
import { ProfileService } from 'modules/profile/profile.service';

@Controller('profile')
@ApiTags('Profile')
@ApiBearerAuth()
export class ProfileController {
	constructor(
		private readonly profileService: ProfileService,
		private readonly profileFormatter: ProfileFormatter,
	) {}

	@Get('me')
	@ApiResponse({ status: HttpStatus.OK, type: ProfileResponse })
	public async getMe(@CurrentUser() user: AuthUser): Promise<ProfileResponse> {
		const profile = await this.profileService.getOrCreate(user);
		return this.profileFormatter.toProfileResponse(profile, user.email);
	}

	@Patch('me')
	@ApiResponse({ status: HttpStatus.OK, type: ProfileResponse })
	public async updateProfile(
		@CurrentUser() user: AuthUser,
		@Body() body: UpdateProfileRequest,
	): Promise<ProfileResponse> {
		const profile = await this.profileService.update(user, body);

		return this.profileFormatter.toProfileResponse(profile, user.email);
	}
}
