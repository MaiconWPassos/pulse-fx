import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PrismaService } from '../src/modules/prisma/prisma.service';

describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(() => {
    service = new PrismaService();
    service.$connect = vi.fn().mockResolvedValue(undefined as never);
    service.$disconnect = vi.fn().mockResolvedValue(undefined as never);
    service.$executeRawUnsafe = vi.fn().mockResolvedValue(1 as never);
  });

  it('should connect and initialize database tables onModuleInit', async () => {
    await service.onModuleInit();
    expect(service.$connect).toHaveBeenCalled();
    expect(service.$executeRawUnsafe).toHaveBeenCalledTimes(3);
  });

  it('should handle errors gracefully onModuleInit', async () => {
    service.$executeRawUnsafe = vi.fn().mockRejectedValue(new Error('Table error') as never);
    await expect(service.onModuleInit()).resolves.toBeUndefined();
  });

  it('should disconnect on onModuleDestroy', async () => {
    await service.onModuleDestroy();
    expect(service.$disconnect).toHaveBeenCalled();
  });
});
