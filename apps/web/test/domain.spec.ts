import { describe, it, expect } from 'vitest';
import { IndicatorEntity } from '../src/domain/entities/IndicatorEntity';
import { VariationDomainService } from '../src/domain/services/VariationDomainService';

describe('IndicatorEntity & VariationDomainService (Frontend DDD)', () => {
  it('should format values and change percents correctly', () => {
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

  it('should return correct badge color and denominator label', () => {
    expect(VariationDomainService.getBadgeColor(1.5)).toContain('emerald');
    expect(VariationDomainService.getBadgeColor(-1.5)).toContain('rose');
    expect(VariationDomainService.getBadgeColor(0)).toContain('slate');
    expect(VariationDomainService.getDenominatorLabel('daily')).toBe('vs 1 dia útil anterior');
    expect(VariationDomainService.getDenominatorLabel('monthly')).toBe('vs 1 mês anterior');
  });
});
