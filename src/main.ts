import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { appConfiguration } from 'config/app_configuration';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.enableCors();
	app.useGlobalPipes(
		new ValidationPipe({
			transform: true,
			whitelist: true,
		}),
	);

	const config = new DocumentBuilder()
		.setTitle(appConfiguration.swagger.title)
		.setDescription(appConfiguration.swagger.description)
		.setVersion(appConfiguration.swagger.version)
		.addBearerAuth({
			type: 'http',
			scheme: 'bearer',
		})
		.build();

	const document = SwaggerModule.createDocument(app, config, {
		operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
	});
	SwaggerModule.setup('api', app, document, {
		swaggerOptions: {
			persistAuthorization: true,
			displayRequestDuration: true,
			filter: true,
		},
		customSiteTitle: appConfiguration.swagger.title,
	});

	const configService = app.get(ConfigService);
	await app.listen(configService.getOrThrow<number>('port'));
}
void bootstrap();
