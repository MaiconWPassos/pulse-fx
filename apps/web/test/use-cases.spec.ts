import { describe, it, expect, vi } from 'vitest';
import { GetIndicatorsUseCase } from '../src/application/use-cases/GetIndicatorsUseCase';
import { ToggleFavoriteUseCase } from '../src/application/use-cases/ToggleFavoriteUseCase';
import { IndicatorEntity } from '../src/domain/entities/IndicatorEntity';

describe('Frontend UseCases (DDD Application Layer)', () => {
  const mockRepo: any = {
    getIndicators: vi.fn().mockResolvedValue([
      new IndicatorEntity(
        '1', 'USD_BRL', 'Dólar PTAX', 'Desc', 'bcb', 'fx', 'daily', 'BRL',
        5.50, '2026-08-24', 5.40, '2026-08-23', 1.85, false, 'Lim', new Date().toISOString()
      )
    ]),
    toggleFavorite: vi.fn().mockResolvedValue({ id: '1', isFavorite: true }),
  };

  it('should execute GetIndicatorsUseCase and return entities', async () => {
    const useCase = new GetIndicatorsUseCase(mockRepo);
    const result = await useCase.execute('fx', false);
    expect(result).toHaveLength(1);
    expect(result[0].code).toBe('USD_BRL');
  });

  it('should execute ToggleFavoriteUseCase', async () => {
    const useCase = new ToggleFavoriteUseCase(mockRepo);
    const result = await useCase.execute('1');
    expect(result.isFavorite).toBe(true);
  });
});
