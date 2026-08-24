import React from 'react';
import { Star, Globe, DollarSign, TrendingUp } from 'lucide-react';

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
    { id: 'macro-br', label: 'Macro Brasil', icon: TrendingUp },
    { id: 'macro-us', label: 'Macro EUA', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800/60">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id && !favoritesOnly;
          return (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Favorites Toggle */}
      <button
        onClick={onToggleFavoritesOnly}
        className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
          favoritesOnly
            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30 shadow-sm'
            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
        }`}
      >
        <Star className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-amber-400 text-amber-400' : ''}`} />
        <span>Meus Favoritos</span>
      </button>
    </div>
  );
};
