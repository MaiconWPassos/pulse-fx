import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SyncService } from '../src/modules/sync/sync.service';

describe('SyncService', () => {
  let syncService: SyncService;
  let mockPrisma: any;
  let mockBcb: any;
  let mockFred: any;

  beforeEach(() => {
    mockPrisma = {
      indicator: {
        upsert: vi.fn().mockResolvedValue({ id: 'ind-id' }),
        findUnique: vi.fn().mockResolvedValue({ id: 'ind-id' }),
      },
      observation: {
        upsert: vi.fn().mockResolvedValue({ id: 'obs-id' }),
      },
    };

    mockBcb = {
      fetchUsdPtax: vi.fn().mockResolvedValue([{ date: '2026-08-24', value: 5.50 }]),
      fetchEurPtax: vi.fn().mockResolvedValue([{ date: '2026-08-24', value: 6.00 }]),
      fetchSelic: vi.fn().mockResolvedValue([{ date: '2026-08-01', value: 11.25 }]),
      fetchIpca: vi.fn().mockResolvedValue([{ date: '2026-08-01', value: 4.42 }]),
    };

    mockFred = {
      fetchSeries: vi.fn().mockResolvedValue([{ date: '2026-08-01', value: 5.08 }]),
    };

    syncService = new SyncService(mockPrisma, mockBcb, mockFred);
  });

  it('should run syncAll and persist indicators and observations', async () => {
    const res = await syncService.syncAll();
    expect(res.synced).toBe(true);
    expect(res.count).toBeGreaterThan(0);
    expect(mockPrisma.indicator.upsert).toHaveBeenCalled();
    expect(mockPrisma.observation.upsert).toHaveBeenCalled();
  });
});
