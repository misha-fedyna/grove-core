import { ApiProperty } from 'common/decorators/api_property.decorator';

export class UpdateProfileRequest {
	@ApiProperty({ type: String, isEmpty: false, maxLength: 100 })
	firstName: string;

	@ApiProperty({ type: String, isEmpty: false, maxLength: 100 })
	lastName: string;
}
