import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { config } from './common/config/env-config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.setGlobalPrefix('api');

  const options = new DocumentBuilder()
    .setTitle('Warehouse Crm API')
    .setDescription('REST API for Warehouse CRM')
    .setVersion('1.0.0')
    .addTag('Apies')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  await app.listen(config.port, () => {
    console.log(`http://localhost:${config.port}`);
    console.log(`http://localhost:${config.port}/docs`);
  });
}
bootstrap();
