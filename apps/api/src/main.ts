import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  app.setGlobalPrefix('api/v1');

  // Health check endpoint
  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/api/v1/health', (req: any, res: any) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Pulse FX API',
    });
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Pulse FX API running on port ${port} at http://localhost:${port}/api/v1`);
}
bootstrap();
