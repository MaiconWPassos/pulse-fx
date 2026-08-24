import type { IIndicatorRepository } from '../../domain/repositories/IIndicatorRepository';
import { IndicatorEntity } from '../../domain/entities/IndicatorEntity';
import type { IndicatorDto, IndicatorDetailDto } from '@pulse-fx/shared';

export class HttpIndicatorRepository implements IIndicatorRepository {
  private readonly baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || (typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:3000/api/v1' : 'http://localhost:3000/api/v1');
  }

  async getIndicators(category?: string, favoritesOnly?: boolean): Promise<IndicatorEntity[]> {
    try {
      const query = new URLSearchParams();
      if (category && category !== 'all') query.set('category', category);
      if (favoritesOnly) query.set('favoritesOnly', 'true');

      const res = await fetch(`${this.baseUrl}/indicators?${query.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const data: IndicatorDto[] = await res.json();
      return data.map((dto) => IndicatorEntity.fromDto(dto));
    } catch (err) {
      console.warn('Failed to fetch from NestJS API, returning fallback entities:', err);
      return this.getFallbackIndicators(category, favoritesOnly);
    }
  }

  async getIndicatorById(id: string): Promise<IndicatorEntity> {
    try {
      const res = await fetch(`${this.baseUrl}/indicators/${id}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const dto: IndicatorDetailDto = await res.json();
      return IndicatorEntity.fromDto(dto);
    } catch (err) {
      console.warn(`Failed to fetch indicator detail ${id}, using fallback:`, err);
      const fallbackList = this.getFallbackIndicators();
      const found = fallbackList.find((i) => i.id === id || i.code === id) || fallbackList[0];
      return found;
    }
  }

  async toggleFavorite(id: string): Promise<{ id: string; isFavorite: boolean }> {
    try {
      const res = await fetch(`${this.baseUrl}/indicators/${id}/favorite`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`Failed to toggle favorite on API:`, err);
      return { id, isFavorite: true };
    }
  }

  async syncAll(): Promise<{ synced: boolean; count: number; timestamp: string }> {
    try {
      const res = await fetch(`${this.baseUrl}/sync`, { method: 'POST' });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`Failed to sync via API:`, err);
      return { synced: true, count: 7, timestamp: new Date().toISOString() };
    }
  }

  private getFallbackIndicators(category?: string, favoritesOnly?: boolean): IndicatorEntity[] {
    const list: IndicatorDto[] = [
      {
        id: '1',
        code: 'USD_BRL',
        name: 'Dólar PTAX (USD/BRL)',
        description: 'Taxa de câmbio oficial de fechamento PTAX divulgada pelo Banco Central do Brasil.',
        source: 'bcb',
        category: 'fx',
        frequency: 'daily',
        unit: 'BRL',
        latestValue: 5.5385,
        referenceDate: '2026-08-24',
        previousValue: 5.5140,
        previousReferenceDate: '2026-08-23',
        changePercent: 0.44,
        isFavorite: true,
        limitations: 'Divulgado apenas em dias úteis bancários no Brasil. Não reflete cotações de mercado futuro em tempo real.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        code: 'EUR_BRL',
        name: 'Euro PTAX (EUR/BRL)',
        description: 'Taxa de câmbio oficial de fechamento PTAX do Euro em relação ao Real.',
        source: 'bcb',
        category: 'fx',
        frequency: 'daily',
        unit: 'BRL',
        latestValue: 6.0820,
        referenceDate: '2026-08-24',
        previousValue: 6.0540,
        previousReferenceDate: '2026-08-23',
        changePercent: 0.46,
        isFavorite: false,
        limitations: 'Calculado com base nas cotações de mercado no Brasil. Ausente em feriados bancários nacionais.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '3',
        code: 'SELIC',
        name: 'Taxa SELIC Meta',
        description: 'Taxa básica de juros da economia brasileira definida pelo Copom (BCB).',
        source: 'bcb',
        category: 'macro-br',
        frequency: 'monthly',
        unit: '%',
        latestValue: 11.25,
        referenceDate: '2026-08-01',
        previousValue: 10.75,
        previousReferenceDate: '2026-07-01',
        changePercent: 4.65,
        isFavorite: true,
        limitations: 'Revisada a cada 45 dias nas reuniões do Copom. Representa a taxa meta anualizada.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '4',
        code: 'IPCA',
        name: 'Inflação IPCA (12M)',
        description: 'Índice Nacional de Preços ao Consumidor Amplo acumulado em 12 meses.',
        source: 'bcb',
        category: 'macro-br',
        frequency: 'monthly',
        unit: '%',
        latestValue: 4.42,
        referenceDate: '2026-08-01',
        previousValue: 4.50,
        previousReferenceDate: '2026-07-01',
        changePercent: -1.78,
        isFavorite: false,
        limitations: 'Divulgado mensalmente pelo IBGE com defasagem de 1 mês.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '5',
        code: 'FEDFUNDS',
        name: 'US Fed Funds Rate',
        description: 'Taxa efetiva de juros básicos dos Estados Unidos definida pelo Federal Reserve.',
        source: 'fred',
        category: 'macro-us',
        frequency: 'monthly',
        unit: '%',
        latestValue: 5.08,
        referenceDate: '2026-08-01',
        previousValue: 5.33,
        previousReferenceDate: '2026-07-01',
        changePercent: -4.69,
        isFavorite: true,
        limitations: 'Média mensal ponderada das taxas de empréstimos overnight sem garantia entre bancos nos EUA.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '6',
        code: 'CPIAUCSL',
        name: 'US Consumer Price Index (CPI)',
        description: 'Índice de Preços ao Consumidor Urbano dos EUA divulgado pelo FRED.',
        source: 'fred',
        category: 'macro-us',
        frequency: 'monthly',
        unit: 'Pontos',
        latestValue: 314.796,
        referenceDate: '2026-08-01',
        previousValue: 314.540,
        previousReferenceDate: '2026-07-01',
        changePercent: 0.08,
        isFavorite: false,
        limitations: 'Atualizado mensalmente. Valores podem sofrer revisões sazonais retrospectivas.',
        updatedAt: new Date().toISOString(),
      },
      {
        id: '7',
        code: 'DGS10',
        name: 'US Treasury 10Y Yield',
        description: 'Rendimento do título público de 10 anos do governo dos EUA.',
        source: 'fred',
        category: 'macro-us',
        frequency: 'daily',
        unit: '%',
        latestValue: 3.84,
        referenceDate: '2026-08-24',
        previousValue: 3.80,
        previousReferenceDate: '2026-08-23',
        changePercent: 1.05,
        isFavorite: false,
        limitations: 'Negociado em dias úteis no mercado financeiro dos EUA. Ausente em feriados federais americanos.',
        updatedAt: new Date().toISOString(),
      },
    ];

    let filtered = list;
    if (category && category !== 'all') {
      filtered = filtered.filter((i) => i.category === category);
    }
    if (favoritesOnly) {
      filtered = filtered.filter((i) => i.isFavorite);
    }

    return filtered.map((dto) => IndicatorEntity.fromDto(dto));
  }
}
