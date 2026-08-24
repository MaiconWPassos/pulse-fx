import { describe, it, expect, beforeEach, vi } from 'vitest';
import { IndicatorsService } from '../src/modules/indicators/indicators.service';
import { NotFoundException } from '@nestjs/common';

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
        findFirst: vi.fn().mockImplementation(({ where }) => {
          if (where.OR && where.OR.some((o: any) => o.id === 'invalid' || o.code === 'invalid')) {
            return Promise.resolve(null);
          }
          return Promise.resolve({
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
          });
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

  it('should auto-sync if table count is 0', async () => {
    mockPrisma.indicator.count.mockResolvedValueOnce(0);
    await service.findAll();
    expect(mockSync.syncAll).toHaveBeenCalled();
  });

  it('should find all indicators with filters and return DTOs with changePercent', async () => {
    const result = await service.findAll('fx', true);
    expect(result).toHaveLength(1);
    expect(result[0].code).toBe('USD_BRL');
    expect(result[0].latestValue).toBe(5.50);
    expect(result[0].previousValue).toBe(5.40);
    expect(result[0].changePercent).toBe(1.85);
  });

  it('should find one indicator by code/id', async () => {
    const result = await service.findOne('USD_BRL');
    expect(result.id).toBe('ind-1');
    expect(result.code).toBe('USD_BRL');
    expect(result.history).toHaveLength(1);
  });

  it('should throw NotFoundException when indicator not found in findOne', async () => {
    await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);
  });

  it('should toggle favorite status', async () => {
    const result = await service.toggleFavorite('USD_BRL');
    expect(result.isFavorite).toBe(true);
  });

  it('should throw NotFoundException when indicator not found in toggleFavorite', async () => {
    await expect(service.toggleFavorite('invalid')).rejects.toThrow(NotFoundException);
  });
});
