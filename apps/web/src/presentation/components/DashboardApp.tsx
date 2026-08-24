import React, { useEffect, useState, useMemo } from 'react';
import { HttpIndicatorRepository } from '../../infrastructure/repositories/HttpIndicatorRepository';
import { GetIndicatorsUseCase } from '../../application/use-cases/GetIndicatorsUseCase';
import { GetIndicatorDetailUseCase } from '../../application/use-cases/GetIndicatorDetailUseCase';
import { ToggleFavoriteUseCase } from '../../application/use-cases/ToggleFavoriteUseCase';
import { SyncIndicatorsUseCase } from '../../application/use-cases/SyncIndicatorsUseCase';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import { Header } from './Header';
import { DisclaimerBanner } from './DisclaimerBanner';
import { FilterBar } from './FilterBar';
import { IndicatorCard } from './IndicatorCard';
import { IndicatorDetailModal } from './IndicatorDetailModal';
import { Loader2 } from 'lucide-react';
import { initWebTelemetry } from '../../infrastructure/telemetry/tracer';

export const DashboardApp: React.FC = () => {
  useEffect(() => {
    initWebTelemetry();
  }, []);
  // DDD Setup
  const repository = useMemo(() => new HttpIndicatorRepository(), []);
  const getIndicatorsUseCase = useMemo(() => new GetIndicatorsUseCase(repository), [repository]);
  const getDetailUseCase = useMemo(() => new GetIndicatorDetailUseCase(repository), [repository]);
  const toggleFavoriteUseCase = useMemo(() => new ToggleFavoriteUseCase(repository), [repository]);
  const syncUseCase = useMemo(() => new SyncIndicatorsUseCase(repository), [repository]);

  // React Component States
  const [indicators, setIndicators] = useState<IndicatorEntity[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorEntity | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await getIndicatorsUseCase.execute(selectedCategory, favoritesOnly);
      setIndicators(data);
    } catch (err) {
      console.error('Error loading indicators:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedCategory, favoritesOnly]);

  const handleToggleFavorite = async (id: string) => {
    try {
      await toggleFavoriteUseCase.execute(id);
      await loadData();
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  };

  const handleSelectIndicator = async (indicator: IndicatorEntity) => {
    try {
      const fullDetail = await getDetailUseCase.execute(indicator.id);
      setSelectedIndicator(fullDetail);
    } catch (err) {
      setSelectedIndicator(indicator);
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      await syncUseCase.execute();
      await loadData();
    } catch (err) {
      console.error('Sync failed:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Header onSync={handleSync} isSyncing={isSyncing} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">


        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setFavoritesOnly(false);
            setSelectedCategory(cat);
          }}
          favoritesOnly={favoritesOnly}
          onToggleFavoritesOnly={() => setFavoritesOnly(!favoritesOnly)}
        />

        {/* Indicator Cards Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-3">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
            <span className="text-sm font-medium">Carregando cotações e indicadores...</span>
          </div>
        ) : indicators.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800 text-slate-400">
            <p className="text-base font-semibold">Nenhum indicador encontrado para o filtro selecionado.</p>
            <p className="text-xs mt-1">Tente remover os filtros ou clique em "Sincronizar Fontes".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {indicators.map((ind) => (
              <IndicatorCard
                key={ind.id}
                indicator={ind}
                onToggleFavorite={handleToggleFavorite}
                onSelect={handleSelectIndicator}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal Detail View */}
      <IndicatorDetailModal
        indicator={selectedIndicator}
        onClose={() => setSelectedIndicator(null)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/60 bg-slate-950/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <div>
            <strong>Pulse FX</strong> — Plataforma de Inteligência e Acompanhamento de Câmbio Oficial e Macroeconomia.
            <div className="text-[11px] text-amber-400/90 mt-0.5">Aviso: Informação estritamente educacional; não constitui recomendação de investimento.</div>
          </div>
          <div>Dados oficiais: Banco Central do Brasil (BCB) & Federal Reserve Economic Data (FRED).</div>
        </div>
      </footer>
    </div>
  );
};
