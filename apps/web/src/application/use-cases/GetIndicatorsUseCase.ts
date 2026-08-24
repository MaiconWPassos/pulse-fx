import type { IIndicatorRepository } from '../../domain/repositories/IIndicatorRepository';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';

export class GetIndicatorsUseCase {
  constructor(private readonly repository: IIndicatorRepository) {}

  async execute(category?: string, favoritesOnly?: boolean): Promise<IndicatorEntity[]> {
    return await this.repository.getIndicators(category, favoritesOnly);
  }
}
