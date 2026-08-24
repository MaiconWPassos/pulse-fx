import { describe, it, expect, vi } from 'vitest';
import { FredService } from '../src/modules/sync/fred.service';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

describe('FredService', () => {
  it('should fetch fallback data when no API key configured', async () => {
    const configService = new ConfigService();
    const service = new FredService(configService);

    const res = await service.fetchSeries('FEDFUNDS');
    expect(res).toHaveLength(4);
    expect(res[0].value).toBe(5.33);

    const cpi = await service.fetchSeries('CPIAUCSL');
    expect(cpi).toHaveLength(4);

    const dgs10 = await service.fetchSeries('DGS10');
    expect(dgs10).toHaveLength(5);

    const defaultSeries = await service.fetchSeries('UNKNOWN');
    expect(defaultSeries).toHaveLength(1);
    expect(defaultSeries[0].value).toBe(100.0);
  });

  it('should fetch from live API when API key is configured', async () => {
    const configService = new ConfigService({ FRED_API_KEY: 'test-key' });
    const service = new FredService(configService);

    vi.spyOn(axios, 'get').mockResolvedValueOnce({
      data: {
        observations: [
          { date: '2026-08-24', value: '5.25' },
          { date: '2026-08-23', value: '.' }, // filtered out
        ],
      },
    });

    const res = await service.fetchSeries('FEDFUNDS');
    expect(res).toHaveLength(1);
    expect(res[0].value).toBe(5.25);
  });

  it('should fallback to mock data when live API throws', async () => {
    const configService = new ConfigService({ FRED_API_KEY: 'test-key' });
    const service = new FredService(configService);

    vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network error'));

    const res = await service.fetchSeries('FEDFUNDS');
    expect(res).toHaveLength(4);
  });
});
