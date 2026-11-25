import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { createRemoteJWKSet, jwtVerify, JWTVerifyGetKey } from 'jose';

import { AuthenticatedRequest } from 'common/auth/auth-user.interface';
import { IS_PUBLIC_KEY } from 'common/auth/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
	private readonly jwks: JWTVerifyGetKey;
	private readonly issuer: string;

	constructor(
		private readonly reflector: Reflector,
		configService: ConfigService,
	) {
		const supabaseUrl = configService.getOrThrow<string>('supabase.url');
		this.issuer = `${supabaseUrl}/auth/v1`;
		this.jwks = createRemoteJWKSet(new URL(`${this.issuer}/.well-known/jwks.json`));
	}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
			context.getHandler(),
			context.getClass(),
		]);
		if (isPublic) {
			return true;
		}

		const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
		const [type, token] = request.headers.authorization?.split(' ') ?? [];
		if (type !== 'Bearer' || !token) {
			throw new UnauthorizedException();
		}

		try {
			const { payload } = await jwtVerify<{
				email?: string;
				user_metadata?: { first_name?: string; last_name?: string };
			}>(token, this.jwks, {
				issuer: this.issuer,
				audience: 'authenticated',
			});
			if (!payload.sub) {
				throw new UnauthorizedException();
			}
			request.user = {
				id: payload.sub,
				email: payload.email,
				firstName: payload.user_metadata?.first_name,
				lastName: payload.user_metadata?.last_name,
			};
			return true;
		} catch {
			throw new UnauthorizedException();
		}
	}
}
