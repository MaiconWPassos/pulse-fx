import { describe, it, expect } from 'vitest';
import { BcbService } from '../src/modules/sync/bcb.service';

describe('BcbService', () => {
  const service = new BcbService();

  it('should fetch USD PTAX data (or fallback)', async () => {
    const res = await service.fetchUsdPtax();
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
    expect(res[0]).toHaveProperty('date');
    expect(res[0]).toHaveProperty('value');
  });

  it('should fetch EUR PTAX data (or fallback)', async () => {
    const res = await service.fetchEurPtax();
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });

  it('should fetch SELIC data (or fallback)', async () => {
    const res = await service.fetchSelic();
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });

  it('should fetch IPCA data (or fallback)', async () => {
    const res = await service.fetchIpca();
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });
});
