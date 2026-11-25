import { ApiProperty } from '@nestjs/swagger';

export class ProfileResponse {
	@ApiProperty()
	id: string;

	@ApiProperty({ required: false })
	email?: string;

	@ApiProperty()
	fullName: string;

	@ApiProperty()
	firstName: string;

	@ApiProperty()
	lastName: string;
}
