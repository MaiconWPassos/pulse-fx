import { describe, it, expect } from 'vitest';
import { IndicatorEntity } from '../src/domain/entities/IndicatorEntity';
import { VariationDomainService } from '../src/domain/services/VariationDomainService';

describe('IndicatorEntity & VariationDomainService (Frontend DDD)', () => {
  it('should format values and change percents correctly for positive FX series', () => {
    const entity = new IndicatorEntity(
      '1',
      'USD_BRL',
      'Dólar PTAX',
      'Descrição',
      'bcb',
      'fx',
      'daily',
      'BRL',
      5.5385,
      '2026-08-24',
      5.5140,
      '2026-08-23',
      0.44,
      true,
      'Limitações',
      new Date().toISOString()
    );

    expect(entity.isPositive).toBe(true);
    expect(entity.isNegative).toBe(false);
    expect(entity.formattedValue).toContain('5,5');
    expect(entity.formattedChangePercent).toBe('+0.44%');
  });

  it('should format negative percentage and non-BRL units correctly', () => {
    const entity = new IndicatorEntity(
      '2',
      'IPCA',
      'IPCA 12M',
      'Descrição',
      'bcb',
      'macro-br',
      'monthly',
      '%',
      -1.5,
      '2026-08-01',
      -1.0,
      '2026-07-01',
      -50.0,
      false,
      'Limitações',
      new Date().toISOString()
    );

    expect(entity.isPositive).toBe(false);
    expect(entity.isNegative).toBe(true);
    expect(entity.formattedValue).toBe('-1.50%');
    expect(entity.formattedChangePercent).toBe('-50.00%');
  });

  it('should handle null values and default units', () => {
    const entity = new IndicatorEntity(
      '3',
      'CPIAUCSL',
      'CPI',
      'Descrição',
      'fred',
      'macro-us',
      'monthly',
      'Pontos',
      null,
      null,
      null,
      null,
      null,
      false,
      'Limitações',
      new Date().toISOString()
    );

    expect(entity.formattedValue).toBe('N/D');
    expect(entity.formattedChangePercent).toBe('0.00%');
  });

  it('should instantiate from DTO using fromDto static method', () => {
    const dto = {
      id: '1',
      code: 'USD_BRL',
      name: 'Dólar PTAX',
      description: 'Desc',
      source: 'bcb' as const,
      category: 'fx' as const,
      frequency: 'daily' as const,
      unit: 'Pontos',
      latestValue: 100,
      referenceDate: '2026-08-24',
      previousValue: 90,
      previousReferenceDate: '2026-08-23',
      changePercent: 11.11,
      isFavorite: true,
      limitations: 'Lim',
      updatedAt: '2026-08-24',
      history: [{ date: '2026-08-24', value: 100 }],
    };

    const entity = IndicatorEntity.fromDto(dto);
    expect(entity.id).toBe('1');
    expect(entity.history).toHaveLength(1);
    expect(entity.formattedValue).toBe('100 Pontos');
  });

  it('should return correct badge color and denominator label', () => {
    expect(VariationDomainService.getBadgeColor(1.5)).toContain('emerald');
    expect(VariationDomainService.getBadgeColor(-1.5)).toContain('rose');
    expect(VariationDomainService.getBadgeColor(0)).toContain('slate');
    expect(VariationDomainService.getBadgeColor(null)).toContain('slate');
    expect(VariationDomainService.getDenominatorLabel('daily')).toBe('vs 1 dia útil anterior');
    expect(VariationDomainService.getDenominatorLabel('monthly')).toBe('vs 1 mês anterior');
  });
});
