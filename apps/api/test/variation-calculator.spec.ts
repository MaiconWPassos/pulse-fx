import { describe, it, expect } from 'vitest';
import { VariationCalculator } from '../src/modules/indicators/variation-calculator';

describe('VariationCalculator', () => {
  it('should return nulls when observation list is empty', () => {
    const res = VariationCalculator.calculate([], 'daily');
    expect(res.latestValue).toBeNull();
    expect(res.changePercent).toBeNull();
    expect(res.denominatorPeriod).toBe('1 dia útil anterior');
  });

  it('should return 0% change when only 1 observation exists', () => {
    const obs = [{ date: '2026-08-24', value: 5.50 }];
    const res = VariationCalculator.calculate(obs, 'daily');
    expect(res.latestValue).toBe(5.50);
    expect(res.referenceDate).toBe('2026-08-24');
    expect(res.previousValue).toBeNull();
    expect(res.changePercent).toBe(0);
  });

  it('should handle invalid date formats gracefully', () => {
    const obs = [{ date: 'invalid-date', value: 5.50 }];
    const res = VariationCalculator.calculate(obs, 'monthly');
    expect(res.latestValue).toBe(5.50);
    expect(res.denominatorPeriod).toBe('1 mês anterior');
  });

  it('should handle zero previous value without crashing', () => {
    const obs = [
      { date: '2026-08-23', value: 0 },
      { date: '2026-08-24', value: 5.50 },
    ];
    const res = VariationCalculator.calculate(obs, 'daily');
    expect(res.changePercent).toBeNull();
  });

  it('should correctly calculate positive percentage variation for daily FX series', () => {
    const obs = [
      { date: '2026-08-23', value: 5.00 },
      { date: '2026-08-24', value: 5.50 },
    ];
    const res = VariationCalculator.calculate(obs, 'daily');
    expect(res.latestValue).toBe(5.50);
    expect(res.previousValue).toBe(5.00);
    expect(res.changePercent).toBe(10);
    expect(res.denominatorPeriod).toBe('1 dia útil anterior');
  });

  it('should correctly calculate negative percentage variation for monthly series', () => {
    const obs = [
      { date: '2026-07-01', value: 10.00 },
      { date: '2026-08-01', value: 9.00 },
    ];
    const res = VariationCalculator.calculate(obs, 'monthly');
    expect(res.latestValue).toBe(9.00);
    expect(res.previousValue).toBe(10.00);
    expect(res.changePercent).toBe(-10);
    expect(res.denominatorPeriod).toBe('1 mês anterior');
  });

  it('should sort unordered dates correctly', () => {
    const obs = [
      { date: '2026-08-20', value: 5.00 },
      { date: '2026-08-24', value: 5.20 },
      { date: '2026-08-22', value: 5.10 },
    ];
    const res = VariationCalculator.calculate(obs, 'daily');
    expect(res.latestValue).toBe(5.20);
    expect(res.referenceDate).toBe('2026-08-24');
    expect(res.previousValue).toBe(5.10);
    expect(res.previousReferenceDate).toBe('2026-08-22');
  });
});
