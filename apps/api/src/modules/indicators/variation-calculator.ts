export interface RawObservation {
  date: Date | string;
  value: number;
}

export interface VariationOutput {
  latestValue: number | null;
  referenceDate: string | null;
  previousValue: number | null;
  previousReferenceDate: string | null;
  changePercent: number | null;
  denominatorPeriod: string;
}

export class VariationCalculator {
  /**
   * Calculates the percentage variation between the latest observation and the previous valid observation.
   * Format: YYYY-MM-DD for reference dates.
   */
  static calculate(
    observations: RawObservation[],
    frequency: 'daily' | 'monthly'
  ): VariationOutput {
    if (!observations || observations.length === 0) {
      return {
        latestValue: null,
        referenceDate: null,
        previousValue: null,
        previousReferenceDate: null,
        changePercent: null,
        denominatorPeriod: frequency === 'daily' ? '1 dia útil anterior' : '1 mês anterior',
      };
    }

    // Sort observations descending by date (most recent first)
    const sorted = [...observations].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });

    const latest = sorted[0];
    const latestDateStr = this.formatDate(latest.date);

    if (sorted.length === 1) {
      return {
        latestValue: latest.value,
        referenceDate: latestDateStr,
        previousValue: null,
        previousReferenceDate: null,
        changePercent: 0,
        denominatorPeriod: frequency === 'daily' ? '1 dia útil anterior' : '1 mês anterior',
      };
    }

    const previous = sorted[1];
    const previousDateStr = this.formatDate(previous.date);

    let changePercent: number | null = null;
    if (previous.value !== 0 && previous.value !== null && previous.value !== undefined) {
      const rawDiff = ((latest.value - previous.value) / previous.value) * 100;
      changePercent = Math.round(rawDiff * 100) / 100;
    }

    return {
      latestValue: latest.value,
      referenceDate: latestDateStr,
      previousValue: previous.value,
      previousReferenceDate: previousDateStr,
      changePercent,
      denominatorPeriod: frequency === 'daily' ? '1 dia útil anterior' : '1 mês anterior',
    };
  }

  private static formatDate(dateInput: Date | string): string {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return d.toISOString().split('T')[0];
  }
}
