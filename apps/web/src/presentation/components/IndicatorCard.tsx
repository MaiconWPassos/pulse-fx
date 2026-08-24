import React, { useRef } from 'react';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import { VariationDomainService } from '../../domain/services/VariationDomainService';
import { Star, TrendingUp, TrendingDown, Calendar, ArrowUpRight } from 'lucide-react';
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
  const cardRef = useRef<HTMLDivElement>(null);
  const badgeStyle = VariationDomainService.getBadgeColor(indicator.changePercent);
  const denominatorLabel = VariationDomainService.getDenominatorLabel(indicator.frequency);

  // Synthetic mini sparkline data
  const sparklineData = [
    indicator.previousValue ?? indicator.latestValue ?? 100,
    indicator.latestValue ?? 100,
  ];

  // React-bits Mouse Spotlight Effect Handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const isBullish = indicator.isPositive;
  const isBearish = indicator.isNegative;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(indicator)}
      className="spotlight-card p-5.5 relative flex flex-col justify-between cursor-pointer group select-none transition-all duration-300"
    >
      {/* Top Meta Bar */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 uppercase">
              {indicator.source}
            </span>
            <span className="text-xs font-medium text-slate-400 capitalize">
              {indicator.category.replace('-', ' ')}
            </span>
          </div>

          {/* Favorite Star Button */}
          <button
            type="button"
            aria-label="Favoritar indicador"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(indicator.id);
            }}
            className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-slate-400 hover:text-amber-400 transition-all duration-200"
          >
            <Star
              className={`w-4 h-4 transition-transform duration-200 active:scale-125 ${
                indicator.isFavorite
                  ? 'fill-amber-400 text-amber-400 filter drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]'
                  : ''
              }`}
            />
          </button>
        </div>

        {/* Indicator Title */}
        <h3 className="text-base font-bold text-slate-100 tracking-tight group-hover:text-cyan-300 transition-colors duration-200 line-clamp-1">
          {indicator.name}
        </h3>
        <p className="text-xs text-slate-400 line-clamp-2 mt-1 mb-4 leading-relaxed font-normal">
          {indicator.description}
        </p>
      </div>

      {/* Pricing & Change Metric Section */}
      <div className="relative z-10 pt-2 border-t border-slate-800/60">
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <div className="text-2xl font-extrabold tracking-tight text-white font-mono font-tabular">
              {indicator.formattedValue}
            </div>
            <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-0.5">
              <Calendar className="w-3 h-3 text-slate-400" />
              <span>Ref: {indicator.referenceDate || 'N/D'}</span>
            </div>
          </div>

          {/* % Variation Badge */}
          <div className="text-right">
            <div
              className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold font-mono tracking-tight border transition-all duration-200 ${badgeStyle}`}
            >
              {isBullish ? (
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              ) : isBearish ? (
                <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
              ) : null}
              <span>{indicator.formattedChangePercent}</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1 font-medium">
              {denominatorLabel}
            </div>
          </div>
        </div>

        {/* Sparkline Visual */}
        <div className="h-7 w-full pt-0.5 opacity-75 group-hover:opacity-100 transition-opacity duration-300">
          <SparklineChart
            data={sparklineData}
            color={isBearish ? '#f43f5e' : '#10b981'}
            height={26}
          />
        </div>

        {/* Card Footer Action */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/40 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors">
          <span className="font-mono text-[10px] uppercase text-slate-400">
            {indicator.code}
          </span>
          <span className="inline-flex items-center space-x-0.5 font-semibold text-cyan-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all">
            <span>Análise Detalhada</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
