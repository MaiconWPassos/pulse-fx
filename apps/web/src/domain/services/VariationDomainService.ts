export class VariationDomainService {
  public static getBadgeColor(changePercent: number | null): string {
    if (changePercent === null || changePercent === 0) {
      return 'bg-slate-800 text-slate-300 border-slate-700';
    }
    if (changePercent > 0) {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
    return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
  }

  public static getDenominatorLabel(frequency: 'daily' | 'monthly'): string {
    return frequency === 'daily' ? 'vs 1 dia útil anterior' : 'vs 1 mês anterior';
  }
}
