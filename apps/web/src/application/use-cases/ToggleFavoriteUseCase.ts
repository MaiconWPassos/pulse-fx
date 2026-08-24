import type { IIndicatorRepository } from '../../domain/repositories/IIndicatorRepository';

export class ToggleFavoriteUseCase {
  constructor(private readonly repository: IIndicatorRepository) {}

  async execute(id: string): Promise<{ id: string; isFavorite: boolean }> {
    return await this.repository.toggleFavorite(id);
  }
}
