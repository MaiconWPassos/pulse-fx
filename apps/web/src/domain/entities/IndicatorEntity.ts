import type { IndicatorDto, IndicatorDetailDto, ObservationDto } from '@pulse-fx/shared';

export class IndicatorEntity {
  constructor(
    public readonly id: string,
    public readonly code: string,
    public readonly name: string,
    public readonly description: string,
    public readonly source: 'bcb' | 'fred',
    public readonly category: 'fx' | 'macro-br' | 'macro-us',
    public readonly frequency: 'daily' | 'monthly',
    public readonly unit: string,
    public readonly latestValue: number | null,
    public readonly referenceDate: string | null,
    public readonly previousValue: number | null,
    public readonly previousReferenceDate: string | null,
    public readonly changePercent: number | null,
    public readonly isFavorite: boolean,
    public readonly limitations: string,
    public readonly updatedAt: string,
    public readonly history: ObservationDto[] = []
  ) {}

  public get isPositive(): boolean {
    return (this.changePercent ?? 0) > 0;
  }

  public get isNegative(): boolean {
    return (this.changePercent ?? 0) < 0;
  }

  public get formattedValue(): string {
    if (this.latestValue === null) return 'N/D';
    if (this.unit === 'BRL') {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(this.latestValue);
    }
    if (this.unit === '%') {
      return `${this.latestValue.toFixed(2)}%`;
    }
    return `${this.latestValue.toLocaleString('pt-BR')} ${this.unit}`;
  }

  public get formattedChangePercent(): string {
    if (this.changePercent === null) return '0.00%';
    const sign = this.changePercent > 0 ? '+' : '';
    return `${sign}${this.changePercent.toFixed(2)}%`;
  }

  public static fromDto(dto: IndicatorDto | IndicatorDetailDto): IndicatorEntity {
    const history = 'history' in dto ? (dto as IndicatorDetailDto).history : [];
    return new IndicatorEntity(
      dto.id,
      dto.code,
      dto.name,
      dto.description,
      dto.source,
      dto.category,
      dto.frequency,
      dto.unit,
      dto.latestValue,
      dto.referenceDate,
      dto.previousValue,
      dto.previousReferenceDate,
      dto.changePercent,
      dto.isFavorite,
      dto.limitations,
      dto.updatedAt,
      history
    );
  }
}
