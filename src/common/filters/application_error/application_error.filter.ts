import { ExceptionFilter, Catch, ArgumentsHost, Logger } from '@nestjs/common';
import type { Response } from 'express';

import { ApplicationError } from './application_error';
import { ERROR_MESSAGES } from './error_messages';
import type { AuthenticatedRequest } from 'common/auth/auth-user.interface';

@Catch(ApplicationError)
export class ApplicationErrorFilter implements ExceptionFilter {
	private readonly logger = new Logger('ApplicationErrorFilter');

	catch(error: ApplicationError, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();
		const request = ctx.getRequest<Partial<AuthenticatedRequest>>();

		const requestDetailsStr = request
			? `[${request.method}: ${request.url}] [User: ${request.user?.id || 'ANONYMOUS'}]`
			: '[NO ENDPOINT]';

		const errorMessage = error.message || ERROR_MESSAGES[error.id] || 'Unexpected Error';

		const errorResponse = {
			id: error.id,
			message: errorMessage,
			statusCode: error.statusCode,
			data: error.data,
		};

		this.logger.warn(`${requestDetailsStr} | Application error: ${JSON.stringify(errorResponse)}`);

		response.status(error.statusCode).send(errorResponse);
	}
}
