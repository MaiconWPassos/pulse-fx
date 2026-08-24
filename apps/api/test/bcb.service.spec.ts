import { describe, it, expect, vi } from 'vitest';
import { BcbService } from '../src/modules/sync/bcb.service';
import axios from 'axios';

describe('BcbService', () => {
  const service = new BcbService();

  it('should parse live API response when axios succeeds', async () => {
    vi.spyOn(axios, 'get').mockResolvedValueOnce({
      data: [{ data: '24/08/2026', valor: '5.55' }],
    });

    const res = await service.fetchUsdPtax();
    expect(res).toHaveLength(1);
    expect(res[0].date).toBe('2026-08-24');
    expect(res[0].value).toBe(5.55);
  });

  it('should handle EUR PTAX live response and fallback on error', async () => {
    vi.spyOn(axios, 'get').mockResolvedValueOnce({
      data: [{ data: '24/08/2026', valor: '6.10' }],
    });

    const res = await service.fetchEurPtax();
    expect(res[0].date).toBe('2026-08-24');
    expect(res[0].value).toBe(6.10);

    vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network error'));
    const fallback = await service.fetchEurPtax();
    expect(fallback.length).toBeGreaterThan(0);
  });

  it('should handle SELIC and IPCA live responses and fallback on error', async () => {
    vi.spyOn(axios, 'get').mockResolvedValueOnce({
      data: [{ data: '01/08/2026', valor: '11.50' }],
    });
    const selic = await service.fetchSelic();
    expect(selic[0].value).toBe(11.50);

    vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network error'));
    const selicFallback = await service.fetchSelic();
    expect(selicFallback.length).toBeGreaterThan(0);

    vi.spyOn(axios, 'get').mockResolvedValueOnce({
      data: [{ data: '01/08/2026', valor: '4.50' }],
    });
    const ipca = await service.fetchIpca();
    expect(ipca[0].value).toBe(4.50);

    vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network error'));
    const ipcaFallback = await service.fetchIpca();
    expect(ipcaFallback.length).toBeGreaterThan(0);
  });

  it('should fallback to mock USD data on error', async () => {
    vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network error'));
    const res = await service.fetchUsdPtax();
    expect(res.length).toBeGreaterThan(0);
  });
});
