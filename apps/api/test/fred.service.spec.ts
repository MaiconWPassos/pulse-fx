import { describe, it, expect } from 'vitest';
import { FredService } from '../src/modules/sync/fred.service';
import { ConfigService } from '@nestjs/config';

describe('FredService', () => {
  const configService = new ConfigService();
  const service = new FredService(configService);

  it('should fetch FRED FEDFUNDS series', async () => {
    const res = await service.fetchSeries('FEDFUNDS');
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
    expect(res[0]).toHaveProperty('value');
  });

  it('should fetch FRED CPIAUCSL series', async () => {
    const res = await service.fetchSeries('CPIAUCSL');
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });

  it('should fetch FRED DGS10 series', async () => {
    const res = await service.fetchSeries('DGS10');
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });
});
