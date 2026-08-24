import React from 'react';
import { Star, Globe, DollarSign, TrendingUp, BarChart3 } from 'lucide-react';

interface FilterBarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  favoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  favoritesOnly,
  onToggleFavoritesOnly,
}) => {
  const categories = [
    { id: 'all', label: 'Todos os Indicadores', icon: Globe },
    { id: 'fx', label: 'Câmbio PTAX', icon: DollarSign },
    { id: 'macro-br', label: 'Macro Brasil', icon: BarChart3 },
    { id: 'macro-us', label: 'Macro EUA', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/60">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id && !favoritesOnly;
          return (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
              }}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 ${
                isActive
                  ? 'glass-pill-active text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                  : 'glass-pill text-slate-400 hover:text-slate-200 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Favorites Toggle Button */}
      <button
        onClick={onToggleFavoritesOnly}
        className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border ${
          favoritesOnly
            ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
            : 'glass-pill text-slate-400 hover:text-slate-200 hover:border-slate-700 hover:bg-slate-800/40'
        }`}
      >
        <Star
          className={`w-3.5 h-3.5 transition-colors ${
            favoritesOnly ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
          }`}
        />
        <span>Séries Favoritas</span>
      </button>
    </div>
  );
};
