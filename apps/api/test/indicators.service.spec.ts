import { describe, it, expect, beforeEach, vi } from 'vitest';
import { IndicatorsService } from '../src/modules/indicators/indicators.service';

describe('IndicatorsService', () => {
  let service: IndicatorsService;
  let mockPrisma: any;
  let mockSync: any;

  beforeEach(() => {
    mockPrisma = {
      indicator: {
        count: vi.fn().mockResolvedValue(1),
        findMany: vi.fn().mockResolvedValue([
          {
            id: 'ind-1',
            code: 'USD_BRL',
            name: 'Dólar PTAX',
            description: 'Descrição',
            source: 'bcb',
            category: 'fx',
            frequency: 'daily',
            unit: 'BRL',
            limitations: 'Limitações',
            isFavorite: true,
            updatedAt: new Date(),
            observations: [
              { date: new Date('2026-08-24'), value: 5.50 },
              { date: new Date('2026-08-23'), value: 5.40 },
            ],
          },
        ]),
        findFirst: vi.fn().mockResolvedValue({
          id: 'ind-1',
          code: 'USD_BRL',
          name: 'Dólar PTAX',
          description: 'Descrição',
          source: 'bcb',
          category: 'fx',
          frequency: 'daily',
          unit: 'BRL',
          limitations: 'Limitações',
          isFavorite: false,
          updatedAt: new Date(),
          observations: [
            { id: 'obs-1', date: new Date('2026-08-24'), value: 5.50 },
          ],
        }),
        update: vi.fn().mockResolvedValue({
          id: 'ind-1',
          isFavorite: true,
        }),
      },
    };

    mockSync = {
      syncAll: vi.fn().mockResolvedValue({ synced: true, count: 10, timestamp: '' }),
    };

    service = new IndicatorsService(mockPrisma, mockSync);
  });

  it('should find all indicators and return DTOs with changePercent', async () => {
    const result = await service.findAll();
    expect(result).toHaveLength(1);
    expect(result[0].code).toBe('USD_BRL');
    expect(result[0].latestValue).toBe(5.50);
    expect(result[0].previousValue).toBe(5.40);
    expect(result[0].changePercent).toBe(1.85); // ((5.5 - 5.4)/5.4)*100
  });

  it('should find one indicator by code/id', async () => {
    const result = await service.findOne('USD_BRL');
    expect(result.id).toBe('ind-1');
    expect(result.code).toBe('USD_BRL');
    expect(result.history).toHaveLength(1);
  });

  it('should toggle favorite status', async () => {
    const result = await service.toggleFavorite('USD_BRL');
    expect(result.isFavorite).toBe(true);
  });
});
