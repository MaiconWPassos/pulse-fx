import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HttpIndicatorRepository } from '../src/infrastructure/repositories/HttpIndicatorRepository';

describe('HttpIndicatorRepository (Infrastructure Layer)', () => {
  let repo: HttpIndicatorRepository;

  beforeEach(() => {
    repo = new HttpIndicatorRepository('http://localhost:3000/api/v1');
    vi.restoreAllMocks();
  });

  it('should fetch indicators successfully from API', async () => {
    const mockData = [
      {
        id: '1',
        code: 'USD_BRL',
        name: 'Dólar PTAX',
        description: 'Desc',
        source: 'bcb',
        category: 'fx',
        frequency: 'daily',
        unit: 'BRL',
        latestValue: 5.50,
        referenceDate: '2026-08-24',
        previousValue: 5.40,
        previousReferenceDate: '2026-08-23',
        changePercent: 1.85,
        isFavorite: true,
        limitations: 'Lim',
        updatedAt: '2026-08-24',
      },
    ];

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    } as any);

    const result = await repo.getIndicators('fx', true);
    expect(result).toHaveLength(1);
    expect(result[0].code).toBe('USD_BRL');
  });

  it('should fallback to curated local indicators when fetch fails', async () => {
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));

    const result = await repo.getIndicators('fx', false);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].category).toBe('fx');
  });

  it('should filter fallback indicators by favoritesOnly and categories', async () => {
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));
    const favorites = await repo.getIndicators('all', true);
    expect(favorites.every((i) => i.isFavorite)).toBe(true);
  });

  it('should fetch indicator details by id from API and fallback on error', async () => {
    const mockDetail = {
      id: '1',
      code: 'USD_BRL',
      name: 'Dólar PTAX',
      description: 'Desc',
      source: 'bcb',
      category: 'fx',
      frequency: 'daily',
      unit: 'BRL',
      latestValue: 5.50,
      referenceDate: '2026-08-24',
      previousValue: 5.40,
      previousReferenceDate: '2026-08-23',
      changePercent: 1.85,
      isFavorite: true,
      limitations: 'Lim',
      updatedAt: '2026-08-24',
      history: [{ date: '2026-08-24', value: 5.50 }],
    };

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockDetail,
    } as any);

    const detail = await repo.getIndicatorById('1');
    expect(detail.id).toBe('1');
    expect(detail.history).toHaveLength(1);

    // Fallback branch
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));
    const fallbackDetail = await repo.getIndicatorById('USD_BRL');
    expect(fallbackDetail.code).toBe('USD_BRL');
  });

  it('should toggle favorite status on API and fallback on error', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: '1', isFavorite: true }),
    } as any);

    const res = await repo.toggleFavorite('1');
    expect(res.isFavorite).toBe(true);

    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));
    const fallbackRes = await repo.toggleFavorite('1');
    expect(fallbackRes.isFavorite).toBe(true);
  });

  it('should sync all indicators on API and fallback on error', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ synced: true, count: 7, timestamp: '2026-08-24' }),
    } as any);

    const res = await repo.syncAll();
    expect(res.synced).toBe(true);

    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'));
    const fallbackRes = await repo.syncAll();
    expect(fallbackRes.synced).toBe(true);
  });
});
