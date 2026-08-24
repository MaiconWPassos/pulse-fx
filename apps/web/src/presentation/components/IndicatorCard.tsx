import React from 'react';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import { VariationDomainService } from '../../domain/services/VariationDomainService';
import { Star, TrendingUp, TrendingDown, Calendar, Info } from 'lucide-react';
import { SparklineChart } from './SparklineChart';

interface IndicatorCardProps {
  indicator: IndicatorEntity;
  onToggleFavorite: (id: string) => void;
  onSelect: (indicator: IndicatorEntity) => void;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  indicator,
  onToggleFavorite,
  onSelect,
}) => {
  const badgeStyle = VariationDomainService.getBadgeColor(indicator.changePercent);
  const denominatorLabel = VariationDomainService.getDenominatorLabel(indicator.frequency);

  // Generate synthetic mini sparkline from latest & previous
  const sparklineData = [
    indicator.previousValue ?? indicator.latestValue ?? 100,
    indicator.latestValue ?? 100,
  ];

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 relative flex flex-col justify-between group cursor-pointer"
         onClick={() => onSelect(indicator)}>
      {/* Header row */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                {indicator.source.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400 capitalize">
                {indicator.category.replace('-', ' ')}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100 mt-1 group-hover:text-cyan-300 transition-colors">
              {indicator.name}
            </h3>
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(indicator.id);
            }}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                indicator.isFavorite ? 'fill-amber-400 text-amber-400' : ''
              }`}
            />
          </button>
        </div>

        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {indicator.description}
        </p>
      </div>

      {/* Value & % Change Badge */}
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <div className="text-2xl font-black tracking-tight text-white font-mono">
              {indicator.formattedValue}
            </div>
            <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-0.5">
              <Calendar className="w-3 h-3 text-slate-500" />
              <span>Ref: {indicator.referenceDate || 'N/D'}</span>
            </div>
          </div>

          {/* Badge */}
          <div className="text-right">
            <div className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${badgeStyle}`}>
              {indicator.isPositive ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : indicator.isNegative ? (
                <TrendingDown className="w-3.5 h-3.5" />
              ) : null}
              <span>{indicator.formattedChangePercent}</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1 font-medium">
              {denominatorLabel}
            </div>
          </div>
        </div>

        {/* Sparkline Graphic */}
        <div className="h-8 w-full pt-1 opacity-70 group-hover:opacity-100 transition-opacity">
          <SparklineChart
            data={sparklineData}
            color={indicator.isNegative ? '#f43f5e' : '#34d399'}
            height={28}
          />
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center space-x-1 hover:text-slate-300">
            <Info className="w-3 h-3" />
            <span>Ver limitações da série</span>
          </span>
          <span className="font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
            Detalhes →
          </span>
        </div>
      </div>
    </div>
  );
};
