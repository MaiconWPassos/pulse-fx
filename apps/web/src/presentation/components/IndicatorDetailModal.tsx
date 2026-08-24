import React from 'react';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import { X, Calendar, AlertTriangle, Database } from 'lucide-react';
import { SparklineChart } from './SparklineChart';

interface IndicatorDetailModalProps {
  indicator: IndicatorEntity | null;
  onClose: () => void;
}

export const IndicatorDetailModal: React.FC<IndicatorDetailModalProps> = ({
  indicator,
  onClose,
}) => {
  if (!indicator) return null;

  const historyValues = indicator.history.map((h) => h.value);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
              {indicator.source.toUpperCase()} • {indicator.code}
            </span>
            <span className="text-xs text-slate-400 capitalize">
              Frequência: {indicator.frequency === 'daily' ? 'Diária' : 'Mensal'}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-100">{indicator.name}</h2>
          <p className="text-sm text-slate-400 mt-1">{indicator.description}</p>
        </div>

        {/* Highlight Values */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">Último Valor</div>
            <div className="text-xl font-bold text-white font-mono mt-1">
              {indicator.formattedValue}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Data: {indicator.referenceDate}</div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">Valor Anterior</div>
            <div className="text-xl font-bold text-slate-300 font-mono mt-1">
              {indicator.previousValue !== null ? `${indicator.previousValue} ${indicator.unit}` : 'N/D'}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Data: {indicator.previousReferenceDate || 'N/D'}</div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
            <div className="text-xs text-slate-400">Variação %</div>
            <div className={`text-xl font-bold font-mono mt-1 ${indicator.isNegative ? 'text-rose-400' : 'text-emerald-400'}`}>
              {indicator.formattedChangePercent}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Regra Oficial</div>
          </div>
        </div>

        {/* Mini Chart */}
        {historyValues.length > 0 && (
          <div className="mb-6 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
            <div className="text-xs font-semibold text-slate-300 mb-3 flex items-center justify-between">
              <span>Série Temporal Recente</span>
              <span className="text-[11px] text-slate-400 font-normal">{historyValues.length} observações</span>
            </div>
            <div className="h-20 w-full">
              <SparklineChart data={historyValues} color="#38bdf8" height={70} />
            </div>
          </div>
        )}

        {/* Limitations Notice */}
        <div className="mb-6 bg-slate-950/80 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Limitações e Metodologia da Fonte Oficial</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{indicator.limitations}</p>
        </div>

        {/* Observations Table */}
        {indicator.history.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center space-x-1.5">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Histórico de Observações Persistidas</span>
            </h3>
            <div className="overflow-x-auto border border-slate-800 rounded-xl max-h-48">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[11px] uppercase bg-slate-950 text-slate-400 sticky top-0">
                  <tr>
                    <th className="px-4 py-2">Data de Referência</th>
                    <th className="px-4 py-2 text-right">Valor Oficial ({indicator.unit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {indicator.history.map((obs, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40">
                      <td className="px-4 py-2 font-mono flex items-center space-x-1.5">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span>{obs.date}</span>
                      </td>
                      <td className="px-4 py-2 font-mono font-bold text-right text-slate-100">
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
