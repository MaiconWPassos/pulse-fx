import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './modules/prisma/prisma.service';
import { BcbService } from './modules/sync/bcb.service';
import { FredService } from './modules/sync/fred.service';
import { SyncService } from './modules/sync/sync.service';
import { SyncController } from './modules/sync/sync.controller';
import { IndicatorsService } from './modules/indicators/indicators.service';
import { IndicatorsController } from './modules/indicators/indicators.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [SyncController, IndicatorsController],
  providers: [
    PrismaService,
    BcbService,
    FredService,
    SyncService,
    IndicatorsService,
  ],
})
export class AppModule {}
