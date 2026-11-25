import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import { AuthenticatedRequest } from 'common/auth/auth-user.interface';

export const CurrentUser = createParamDecorator(
	(_data: unknown, context: ExecutionContext) => context.switchToHttp().getRequest<AuthenticatedRequest>().user,
);
