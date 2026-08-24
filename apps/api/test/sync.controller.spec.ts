import { describe, it, expect, vi } from 'vitest';
import { SyncController } from '../src/modules/sync/sync.controller';

describe('SyncController', () => {
  const mockService: any = {
    syncAll: vi.fn().mockResolvedValue({ synced: true, count: 7, timestamp: '2026-08-24' }),
  };

  const controller = new SyncController(mockService);

  it('should trigger syncAll', async () => {
    const res = await controller.triggerSync();
    expect(res.synced).toBe(true);
    expect(mockService.syncAll).toHaveBeenCalled();
  });
});
