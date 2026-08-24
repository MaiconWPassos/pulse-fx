import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to PostgreSQL successfully. Ensuring schema is initialized...');

    try {
      await this.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "Indicator" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "code" TEXT NOT NULL UNIQUE,
          "name" TEXT NOT NULL,
          "description" TEXT NOT NULL,
          "source" TEXT NOT NULL,
          "category" TEXT NOT NULL,
          "frequency" TEXT NOT NULL,
          "unit" TEXT NOT NULL,
          "limitations" TEXT NOT NULL,
          "isFavorite" BOOLEAN NOT NULL DEFAULT false,
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await this.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "Observation" (
          "id" TEXT NOT NULL PRIMARY KEY,
          "indicatorId" TEXT NOT NULL REFERENCES "Indicator"("id") ON DELETE CASCADE,
          "date" TIMESTAMP(3) NOT NULL,
          "value" DOUBLE PRECISION NOT NULL,
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          CONSTRAINT "Observation_indicatorId_date_key" UNIQUE ("indicatorId", "date")
        )
      `);

      await this.$executeRawUnsafe(`
        CREATE INDEX IF NOT EXISTS "Observation_indicatorId_date_idx" ON "Observation"("indicatorId", "date")
      `);

      this.logger.log('Database tables verified and ready.');
    } catch (err: any) {
      this.logger.error(`Schema initialization error: ${err.message}`);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
