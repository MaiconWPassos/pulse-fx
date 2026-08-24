import type { IIndicatorRepository } from '../../domain/repositories/IIndicatorRepository';

export class SyncIndicatorsUseCase {
  constructor(private readonly repository: IIndicatorRepository) {}

  async execute(): Promise<{ synced: boolean; count: number; timestamp: string }> {
    return await this.repository.syncAll();
  }
}
