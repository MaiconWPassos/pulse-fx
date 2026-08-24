import { IndicatorEntity } from '../entities/IndicatorEntity';

export interface IIndicatorRepository {
  getIndicators(category?: string, favoritesOnly?: boolean): Promise<IndicatorEntity[]>;
  getIndicatorById(id: string): Promise<IndicatorEntity>;
  toggleFavorite(id: string): Promise<{ id: string; isFavorite: boolean }>;
  syncAll(): Promise<{ synced: boolean; count: number; timestamp: string }>;
}
