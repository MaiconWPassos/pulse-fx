import React, { useEffect } from 'react';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import { X, Calendar, AlertTriangle, Database, TrendingUp, TrendingDown } from 'lucide-react';
import { SparklineChart } from './SparklineChart';

interface IndicatorDetailModalProps {
  indicator: IndicatorEntity | null;
  onClose: () => void;
}

export const IndicatorDetailModal: React.FC<IndicatorDetailModalProps> = ({
  indicator,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!indicator) return null;

  const historyValues = indicator.history.map((h) => h.value);
  const isBullish = indicator.isPositive;
  const isBearish = indicator.isNegative;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-slate-900/95 border border-slate-700/60 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label="Fechar modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-slate-700 transition-all duration-200"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pr-8">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 rounded-md">
              {indicator.source.toUpperCase()} • {indicator.code}
            </span>
            <span className="text-xs font-medium text-slate-400 capitalize">
              Frequência: {indicator.frequency === 'daily' ? 'Diária' : 'Mensal'}
            </span>
          </div>

          <h2 className="text-2xl font-black text-slate-100 tracking-tight">{indicator.name}</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">{indicator.description}</p>
        </div>

        {/* Highlight Values Metric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] font-medium text-slate-400">Último Fechamento</div>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-mono font-tabular mt-1">
              {indicator.formattedValue}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Ref: {indicator.referenceDate}</div>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] font-medium text-slate-400">Fechamento Anterior</div>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-300 font-mono font-tabular mt-1">
              {indicator.previousValue !== null ? `${indicator.previousValue} ${indicator.unit}` : 'N/D'}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Ref: {indicator.previousReferenceDate || 'N/D'}</div>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 col-span-2 sm:col-span-1">
            <div className="text-[11px] font-medium text-slate-400">Variação no Período</div>
            <div className={`text-xl sm:text-2xl font-extrabold font-mono font-tabular mt-1 flex items-center space-x-1 ${
              isBearish ? 'text-rose-400' : isBullish ? 'text-emerald-400' : 'text-slate-300'
            }`}>
              {isBullish ? <TrendingUp className="w-4 h-4" /> : isBearish ? <TrendingDown className="w-4 h-4" /> : null}
              <span>{indicator.formattedChangePercent}</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Fórmula Oficial</div>
          </div>
        </div>

        {/* Mini Chart */}
        {historyValues.length > 0 && (
          <div className="mb-6 bg-slate-950/50 p-5 rounded-2xl border border-slate-800/80">
            <div className="text-xs font-semibold text-slate-300 mb-3 flex items-center justify-between">
              <span>Série Temporal Recente</span>
              <span className="text-[10px] font-mono text-slate-400 font-normal">{historyValues.length} observações</span>
            </div>
            <div className="h-20 w-full">
              <SparklineChart data={historyValues} color={isBearish ? '#f43f5e' : '#06b6d4'} height={70} />
            </div>
          </div>
        )}

        {/* Limitations Notice */}
        <div className="mb-6 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4.5">
          <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs mb-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>Limitações e Metodologia Oficial</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{indicator.limitations}</p>
        </div>

        {/* Observations Table */}
        {indicator.history.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center space-x-1.5">
              <Database className="w-3.5 h-3.5 text-cyan-400" />
              <span>Histórico de Observações no Banco de Dados</span>
            </h3>
            <div className="overflow-x-auto border border-slate-800 rounded-2xl max-h-48">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[10px] uppercase font-mono bg-slate-950 text-slate-400 sticky top-0">
                  <tr>
                    <th className="px-4 py-2.5">Data de Referência</th>
                    <th className="px-4 py-2.5 text-right">Valor Oficial ({indicator.unit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono">
                  {indicator.history.map((obs, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-2 text-slate-400 flex items-center space-x-1.5">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{obs.date}</span>
                      </td>
                      <td className="px-4 py-2 font-bold text-right text-slate-100">
                        {obs.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
