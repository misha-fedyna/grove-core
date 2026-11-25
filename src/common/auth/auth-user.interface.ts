import type { Request } from 'express';

export interface AuthUser {
	id: string;
	email?: string;
	firstName?: string;
	lastName?: string;
}

export interface AuthenticatedRequest extends Request {
	user: AuthUser;
}
