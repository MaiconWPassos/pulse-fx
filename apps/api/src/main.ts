import './tracing';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  app.setGlobalPrefix('api/v1');

  // Swagger OpenAPI Configuration
  const config = new DocumentBuilder()
    .setTitle('Pulse FX API')
    .setDescription(
      'Documentação oficial e interativa da API REST do Pulse FX — Câmbio PTAX & Indicadores Macroeconômicos integrados ao BCB e FRED.'
    )
    .setVersion('1.0.0')
    .addTag('Indicadores', 'Endpoints de consulta de séries, cotações e variações percentuais')
    .addTag('Sincronização', 'Endpoints para disparar sincronização com as APIs do BCB e FRED')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Scalar API Reference Interactive UI
  app.use(
    '/api/docs',
    apiReference({
      spec: {
        content: document,
      },
      theme: 'purple',
      pageTitle: 'Pulse FX — Documentação da API (Scalar)',
      darkMode: true,
    })
  );

  // Raw OpenAPI JSON Schema
  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/api/docs-json', (_req: any, res: any) => {
    res.json(document);
  });

  // Health check endpoint
  httpAdapter.get('/api/v1/health', (_req: any, res: any) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Pulse FX API',
    });
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Pulse FX API running on port ${port} at http://localhost:${port}/api/v1`);
  logger.log(`Scalar API Documentation available at http://localhost:${port}/api/docs`);
}
bootstrap();
