import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { VariationCalculator } from './variation-calculator';
import { IndicatorDto, IndicatorDetailDto, ObservationDto } from '@pulse-fx/shared';
import { SyncService } from '../sync/sync.service';

@Injectable()
export class IndicatorsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly syncService: SyncService,
  ) {}

  async findAll(category?: string, favoritesOnly?: boolean): Promise<IndicatorDto[]> {
    // Check if table is empty, if so trigger auto-sync
    const count = await this.prisma.indicator.count();
    if (count === 0) {
      await this.syncService.syncAll();
    }

    const whereClause: any = {};
    if (category) {
      whereClause.category = category;
    }
    if (favoritesOnly) {
      whereClause.isFavorite = true;
    }

    const indicators = await this.prisma.indicator.findMany({
      where: whereClause,
      include: {
        observations: {
          orderBy: { date: 'desc' },
          take: 30,
        },
      },
      orderBy: { name: 'asc' },
    });

    return indicators.map((ind) => {
      const varCalc = VariationCalculator.calculate(
        ind.observations.map((o) => ({ date: o.date, value: o.value })),
        ind.frequency as 'daily' | 'monthly'
      );

      return {
        id: ind.id,
        code: ind.code,
        name: ind.name,
        description: ind.description,
        source: ind.source as any,
        category: ind.category as any,
        frequency: ind.frequency as any,
        unit: ind.unit,
        latestValue: varCalc.latestValue,
        referenceDate: varCalc.referenceDate,
        previousValue: varCalc.previousValue,
        previousReferenceDate: varCalc.previousReferenceDate,
        changePercent: varCalc.changePercent,
        isFavorite: ind.isFavorite,
        limitations: ind.limitations,
        updatedAt: ind.updatedAt.toISOString(),
      };
    });
  }

  async findOne(idOrCode: string): Promise<IndicatorDetailDto> {
    const ind = await this.prisma.indicator.findFirst({
      where: {
        OR: [{ id: idOrCode }, { code: idOrCode }],
      },
      include: {
        observations: {
          orderBy: { date: 'asc' },
        },
      },
    });

    if (!ind) {
      throw new NotFoundException(`Indicator with ID or Code '${idOrCode}' not found`);
    }

    const varCalc = VariationCalculator.calculate(
      ind.observations.map((o) => ({ date: o.date, value: o.value })),
      ind.frequency as 'daily' | 'monthly'
    );

    const historyDtos: ObservationDto[] = ind.observations.map((o) => ({
      id: o.id,
      date: o.date.toISOString().split('T')[0],
      value: o.value,
    }));

    return {
      id: ind.id,
      code: ind.code,
      name: ind.name,
      description: ind.description,
      source: ind.source as any,
      category: ind.category as any,
      frequency: ind.frequency as any,
      unit: ind.unit,
      latestValue: varCalc.latestValue,
      referenceDate: varCalc.referenceDate,
      previousValue: varCalc.previousValue,
      previousReferenceDate: varCalc.previousReferenceDate,
      changePercent: varCalc.changePercent,
      isFavorite: ind.isFavorite,
      limitations: ind.limitations,
      updatedAt: ind.updatedAt.toISOString(),
      history: historyDtos,
    };
  }

  async toggleFavorite(idOrCode: string): Promise<{ id: string; isFavorite: boolean }> {
    const ind = await this.prisma.indicator.findFirst({
      where: {
        OR: [{ id: idOrCode }, { code: idOrCode }],
      },
    });

    if (!ind) {
      throw new NotFoundException(`Indicator '${idOrCode}' not found`);
    }

    const updated = await this.prisma.indicator.update({
      where: { id: ind.id },
      data: { isFavorite: !ind.isFavorite },
    });

    return {
      id: updated.id,
      isFavorite: updated.isFavorite,
    };
  }
}
