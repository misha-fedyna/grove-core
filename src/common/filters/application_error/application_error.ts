import { HttpStatus } from '@nestjs/common';

export class ApplicationError extends Error {
	static statusCode: number = HttpStatus.BAD_REQUEST;

	public readonly id: string;
	public readonly statusCode: number;

	constructor(
		public readonly message: string = '',
		statusCode?: number,
		public readonly data?: unknown,
	) {
		const ctor = new.target;
		super(message);
		this.statusCode = statusCode ?? ctor.statusCode;
		this.id = this.constructor.name;
	}
}
