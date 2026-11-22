import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { PrismaService } from 'database/prisma.service';

@Global()
@Module({
	providers: [
		{
			provide: PrismaService,
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => new PrismaService(configService.getOrThrow<string>('databaseUrl')),
		},
	],
	exports: [PrismaService],
})
export class PrismaModule {}
