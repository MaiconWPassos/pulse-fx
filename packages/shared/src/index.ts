export type IndicatorCategory = 'fx' | 'macro-br' | 'macro-us';
export type SeriesFrequency = 'daily' | 'monthly';
export type IndicatorSource = 'bcb' | 'fred';

export interface ObservationDto {
  id?: string;
  date: string; // ISO format YYYY-MM-DD
  value: number;
}

export interface IndicatorDto {
  id: string;
  code: string;
  name: string;
  description: string;
  source: IndicatorSource;
  category: IndicatorCategory;
  frequency: SeriesFrequency;
  unit: string;
  latestValue: number | null;
  referenceDate: string | null;
  previousValue: number | null;
  previousReferenceDate: string | null;
  changePercent: number | null;
  isFavorite: boolean;
  limitations: string;
  updatedAt: string;
}

export interface IndicatorDetailDto extends IndicatorDto {
  history: ObservationDto[];
}

export interface VariationResult {
  currentValue: number;
  currentDate: string;
  previousValue: number;
  previousDate: string;
  changePercent: number;
  denominatorPeriod: string;
}

export interface SyncResultDto {
  synced: boolean;
  count: number;
  timestamp: string;
  details?: Record<string, number>;
}
