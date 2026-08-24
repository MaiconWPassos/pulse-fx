import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

export interface ExternalObservation {
  date: string; // YYYY-MM-DD
  value: number;
}

@Injectable()
export class BcbService {
  private readonly logger = new Logger(BcbService.name);

  /**
   * Fetch USD PTAX rates from BCB Olinda or SGS fallback
   */
  async fetchUsdPtax(): Promise<ExternalObservation[]> {
    try {
      // BCB SGS Code 1: Taxa de câmbio - Livre - Dólar americano (venda) - diário
      const url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados/ultimos/30?formato=json';
      const response = await axios.get(url, { timeout: 5000 });
      if (Array.isArray(response.data)) {
        return response.data.map((item: any) => ({
          date: this.parseBcbDate(item.data),
          value: parseFloat(item.valor),
        }));
      }
    } catch (err: any) {
      this.logger.warn(`Failed to fetch USD PTAX from BCB live API: ${err.message}. Using fallback data.`);
    }
    return this.getMockUsdData();
  }

  /**
   * Fetch EUR PTAX rates from BCB SGS
   */
  async fetchEurPtax(): Promise<ExternalObservation[]> {
    try {
      // BCB SGS Code 21619: Euro (venda) - diário
      const url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.21619/dados/ultimos/30?formato=json';
      const response = await axios.get(url, { timeout: 5000 });
      if (Array.isArray(response.data)) {
        return response.data.map((item: any) => ({
          date: this.parseBcbDate(item.data),
          value: parseFloat(item.valor),
        }));
      }
    } catch (err: any) {
      this.logger.warn(`Failed to fetch EUR PTAX from BCB live API: ${err.message}. Using fallback data.`);
    }
    return this.getMockEurData();
  }

  /**
   * Fetch SELIC Meta rate (SGS 432)
   */
  async fetchSelic(): Promise<ExternalObservation[]> {
    try {
      const url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados/ultimos/12?formato=json';
      const response = await axios.get(url, { timeout: 5000 });
      if (Array.isArray(response.data)) {
        return response.data.map((item: any) => ({
          date: this.parseBcbDate(item.data),
          value: parseFloat(item.valor),
        }));
      }
    } catch (err: any) {
      this.logger.warn(`Failed to fetch SELIC from BCB live API: ${err.message}. Using fallback data.`);
    }
    return this.getMockSelicData();
  }

  /**
   * Fetch IPCA 12M rate (SGS 13522)
   */
  async fetchIpca(): Promise<ExternalObservation[]> {
    try {
      const url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.13522/dados/ultimos/12?formato=json';
      const response = await axios.get(url, { timeout: 5000 });
      if (Array.isArray(response.data)) {
        return response.data.map((item: any) => ({
          date: this.parseBcbDate(item.data),
          value: parseFloat(item.valor),
        }));
      }
    } catch (err: any) {
      this.logger.warn(`Failed to fetch IPCA from BCB live API: ${err.message}. Using fallback data.`);
    }
    return this.getMockIpcaData();
  }

  private parseBcbDate(dateStr: string): string {
    // Input format DD/MM/YYYY -> YYYY-MM-DD
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
    }
    return dateStr;
  }

  private getMockUsdData(): ExternalObservation[] {
    return [
      { date: '2026-08-20', value: 5.4820 },
      { date: '2026-08-21', value: 5.5140 },
      { date: '2026-08-22', value: 5.5140 },
      { date: '2026-08-23', value: 5.5140 },
      { date: '2026-08-24', value: 5.5385 },
    ];
  }

  private getMockEurData(): ExternalObservation[] {
    return [
      { date: '2026-08-20', value: 6.0210 },
      { date: '2026-08-21', value: 6.0540 },
      { date: '2026-08-22', value: 6.0540 },
      { date: '2026-08-23', value: 6.0540 },
      { date: '2026-08-24', value: 6.0820 },
    ];
  }

  private getMockSelicData(): ExternalObservation[] {
    return [
      { date: '2026-05-01', value: 10.50 },
      { date: '2026-06-01', value: 10.50 },
      { date: '2026-07-01', value: 10.75 },
      { date: '2026-08-01', value: 11.25 },
    ];
  }

  private getMockIpcaData(): ExternalObservation[] {
    return [
      { date: '2026-05-01', value: 3.69 },
      { date: '2026-06-01', value: 4.00 },
      { date: '2026-07-01', value: 4.50 },
      { date: '2026-08-01', value: 4.42 },
    ];
  }
}
