import { describe, it, expect, vi } from 'vitest';
import { IndicatorsController } from '../src/modules/indicators/indicators.controller';

describe('IndicatorsController', () => {
  const mockService: any = {
    findAll: vi.fn().mockResolvedValue([{ id: '1', code: 'USD_BRL' }]),
    findOne: vi.fn().mockResolvedValue({ id: '1', code: 'USD_BRL', history: [] }),
    toggleFavorite: vi.fn().mockResolvedValue({ id: '1', isFavorite: true }),
  };

  const controller = new IndicatorsController(mockService);

  it('should call findAll with query params', async () => {
    const res = await controller.getIndicators('fx', 'true');
    expect(res).toHaveLength(1);
    expect(mockService.findAll).toHaveBeenCalledWith('fx', true);
  });

  it('should call findAll with empty query params', async () => {
    const res = await controller.getIndicators(undefined, undefined);
    expect(res).toHaveLength(1);
    expect(mockService.findAll).toHaveBeenCalledWith(undefined, false);
  });

  it('should call findOne by id', async () => {
    const res = await controller.getIndicatorById('USD_BRL');
    expect(res.id).toBe('1');
    expect(mockService.findOne).toHaveBeenCalledWith('USD_BRL');
  });

  it('should call toggleFavorite by id', async () => {
    const res = await controller.toggleFavorite('USD_BRL');
    expect(res.isFavorite).toBe(true);
    expect(mockService.toggleFavorite).toHaveBeenCalledWith('USD_BRL');
  });
});
