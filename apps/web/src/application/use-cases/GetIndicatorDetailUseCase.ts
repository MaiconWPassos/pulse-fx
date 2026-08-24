import type { IIndicatorRepository } from '../../domain/repositories/IIndicatorRepository';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';

export class GetIndicatorDetailUseCase {
  constructor(private readonly repository: IIndicatorRepository) {}

  async execute(id: string): Promise<IndicatorEntity> {
    return await this.repository.getIndicatorById(id);
  }
}
