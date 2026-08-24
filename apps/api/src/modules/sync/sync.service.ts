import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BcbService } from './bcb.service';
import { FredService } from './fred.service';

export interface SeedIndicatorDefinition {
  code: string;
  name: string;
  description: string;
  source: 'bcb' | 'fred';
  category: 'fx' | 'macro-br' | 'macro-us';
  frequency: 'daily' | 'monthly';
  unit: string;
  limitations: string;
}

export const SEED_INDICATORS: SeedIndicatorDefinition[] = [
  {
    code: 'USD_BRL',
    name: 'Dólar PTAX (USD/BRL)',
    description: 'Taxa de câmbio oficial de fechamento PTAX divulgada pelo Banco Central do Brasil.',
    source: 'bcb',
    category: 'fx',
    frequency: 'daily',
    unit: 'BRL',
    limitations: 'Divulgado apenas em dias úteis bancários no Brasil por volta das 13h15. Não reflete cotações de mercado futuro em tempo real.',
  },
  {
    code: 'EUR_BRL',
    name: 'Euro PTAX (EUR/BRL)',
    description: 'Taxa de câmbio oficial de fechamento PTAX do Euro em relação ao Real.',
    source: 'bcb',
    category: 'fx',
    frequency: 'daily',
    unit: 'BRL',
    limitations: 'Calculado com base nas cotações de mercado no Brasil. Ausente em feriados bancários nacionais.',
  },
  {
    code: 'SELIC',
    name: 'Taxa SELIC Meta',
    description: 'Taxa básica de juros da economia brasileira definida pelo Copom (BCB).',
    source: 'bcb',
    category: 'macro-br',
    frequency: 'monthly',
    unit: '% a.a.',
    limitations: 'Revisada a cada 45 dias nas reuniões do Copom. Representa a taxa meta anualizada.',
  },
  {
    code: 'IPCA',
    name: 'Inflação IPCA (12M)',
    description: 'Índice Nacional de Preços ao Consumidor Amplo acumulado em 12 meses pelo IBGE/BCB.',
    source: 'bcb',
    category: 'macro-br',
    frequency: 'monthly',
    unit: '%',
    limitations: 'Divulgado mensalmente por volta do dia 10 com defasagem de 1 mês em relação ao período de coleta.',
  },
  {
    code: 'FEDFUNDS',
    name: 'US Fed Funds Rate',
    description: 'Taxa efetiva de juros básicos dos Estados Unidos definida pelo Federal Reserve.',
    source: 'fred',
    category: 'macro-us',
    frequency: 'monthly',
    unit: '%',
    limitations: 'Média mensal ponderada das taxas de empréstimos overnight sem garantia entre bancos nos EUA.',
  },
  {
    code: 'CPIAUCSL',
    name: 'US Consumer Price Index (CPI)',
    description: 'Índice de Preços ao Consumidor Urbano dos EUA divulgado pelo Bureau of Labor Statistics / FRED.',
    source: 'fred',
    category: 'macro-us',
    frequency: 'monthly',
    unit: 'Pontos',
    limitations: 'Atualizado mensalmente. Valores podem sofrer revisões sazonais retrospectivas pelo BLS.',
  },
  {
    code: 'DGS10',
    name: 'US Treasury 10Y Yield',
    description: 'Rendimento do título público de 10 anos do governo dos EUA (Benchmark Global).',
    source: 'fred',
    category: 'macro-us',
    frequency: 'daily',
    unit: '%',
    limitations: 'Negociado em dias úteis no mercado financeiro dos EUA. Ausente em feriados federais americanos.',
  },
];

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcbService: BcbService,
    private readonly fredService: FredService,
  ) {}

  /**
   * Seed indicators metadata and trigger full observations sync
   */
  async syncAll(): Promise<{ synced: boolean; count: number; timestamp: string }> {
    this.logger.log('Starting full synchronization of financial indicators...');

    // 1. Ensure seed indicators exist
    for (const seed of SEED_INDICATORS) {
      await this.prisma.indicator.upsert({
        where: { code: seed.code },
        update: {
          name: seed.name,
          description: seed.description,
          source: seed.source,
          category: seed.category,
          frequency: seed.frequency,
          unit: seed.unit,
          limitations: seed.limitations,
        },
        create: {
          code: seed.code,
          name: seed.name,
          description: seed.description,
          source: seed.source,
          category: seed.category,
          frequency: seed.frequency,
          unit: seed.unit,
          limitations: seed.limitations,
          isFavorite: false,
        },
      });
    }

    let totalObsCount = 0;

    // 2. Sync BCB indicators
    const usdObs = await this.bcbService.fetchUsdPtax();
    totalObsCount += await this.saveObservations('USD_BRL', usdObs);

    const eurObs = await this.bcbService.fetchEurPtax();
    totalObsCount += await this.saveObservations('EUR_BRL', eurObs);

    const selicObs = await this.bcbService.fetchSelic();
    totalObsCount += await this.saveObservations('SELIC', selicObs);

    const ipcaObs = await this.bcbService.fetchIpca();
    totalObsCount += await this.saveObservations('IPCA', ipcaObs);

    // 3. Sync FRED indicators
    const fedObs = await this.fredService.fetchSeries('FEDFUNDS');
    totalObsCount += await this.saveObservations('FEDFUNDS', fedObs);

    const cpiObs = await this.fredService.fetchSeries('CPIAUCSL');
    totalObsCount += await this.saveObservations('CPIAUCSL', cpiObs);

    const dgs10Obs = await this.fredService.fetchSeries('DGS10');
    totalObsCount += await this.saveObservations('DGS10', dgs10Obs);

    this.logger.log(`Sync completed successfully. Total observations processed: ${totalObsCount}`);

    return {
      synced: true,
      count: totalObsCount,
      timestamp: new Date().toISOString(),
    };
  }

  private async saveObservations(code: string, observations: { date: string; value: number }[]): Promise<number> {
    const indicator = await this.prisma.indicator.findUnique({ where: { code } });
    if (!indicator) return 0;

    let saved = 0;
    for (const obs of observations) {
      const obsDate = new Date(obs.date);
      if (isNaN(obsDate.getTime())) continue;

      await this.prisma.observation.upsert({
        where: {
          indicatorId_date: {
            indicatorId: indicator.id,
            date: obsDate,
          },
        },
        update: { value: obs.value },
        create: {
          indicatorId: indicator.id,
          date: obsDate,
          value: obs.value,
        },
      });
      saved++;
    }
    return saved;
  }
}
