import { describe, it, expect, vi } from 'vitest';
import { GetIndicatorsUseCase } from '../src/application/use-cases/GetIndicatorsUseCase';
import { GetIndicatorDetailUseCase } from '../src/application/use-cases/GetIndicatorDetailUseCase';
import { ToggleFavoriteUseCase } from '../src/application/use-cases/ToggleFavoriteUseCase';
import { SyncIndicatorsUseCase } from '../src/application/use-cases/SyncIndicatorsUseCase';
import { IndicatorEntity } from '../src/domain/entities/IndicatorEntity';

describe('Frontend UseCases (DDD Application Layer)', () => {
  const dummyEntity = new IndicatorEntity(
    '1', 'USD_BRL', 'Dólar PTAX', 'Desc', 'bcb', 'fx', 'daily', 'BRL',
    5.50, '2026-08-24', 5.40, '2026-08-23', 1.85, false, 'Lim', new Date().toISOString()
  );

  const mockRepo: any = {
    getIndicators: vi.fn().mockResolvedValue([dummyEntity]),
    getIndicatorById: vi.fn().mockResolvedValue(dummyEntity),
    toggleFavorite: vi.fn().mockResolvedValue({ id: '1', isFavorite: true }),
    syncAll: vi.fn().mockResolvedValue({ synced: true, count: 7, timestamp: '2026-08-24' }),
  };

  it('should execute GetIndicatorsUseCase and return entities', async () => {
    const useCase = new GetIndicatorsUseCase(mockRepo);
    const result = await useCase.execute('fx', false);
    expect(result).toHaveLength(1);
    expect(result[0].code).toBe('USD_BRL');
  });

  it('should execute GetIndicatorDetailUseCase and return entity', async () => {
    const useCase = new GetIndicatorDetailUseCase(mockRepo);
    const result = await useCase.execute('1');
    expect(result.id).toBe('1');
    expect(mockRepo.getIndicatorById).toHaveBeenCalledWith('1');
  });

  it('should execute ToggleFavoriteUseCase', async () => {
    const useCase = new ToggleFavoriteUseCase(mockRepo);
    const result = await useCase.execute('1');
    expect(result.isFavorite).toBe(true);
    expect(mockRepo.toggleFavorite).toHaveBeenCalledWith('1');
  });

  it('should execute SyncIndicatorsUseCase', async () => {
    const useCase = new SyncIndicatorsUseCase(mockRepo);
    const result = await useCase.execute();
    expect(result.synced).toBe(true);
    expect(mockRepo.syncAll).toHaveBeenCalled();
  });
});
