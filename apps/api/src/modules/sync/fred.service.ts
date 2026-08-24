import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ExternalObservation } from './bcb.service';

@Injectable()
export class FredService {
  private readonly logger = new Logger(FredService.name);
  private readonly apiKey: string | undefined;

  constructor(private readonly configService: ConfigService) {
    this.apiKey = this.configService.get<string>('FRED_API_KEY');
  }

  /**
   * Fetch observations for a given FRED series ID
   */
  async fetchSeries(seriesId: string): Promise<ExternalObservation[]> {
    if (!this.apiKey) {
      this.logger.log(`No FRED_API_KEY configured. Using fallback data for FRED series: ${seriesId}`);
      return this.getMockFredData(seriesId);
    }

    try {
      const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=${this.apiKey}&file_type=json&sort_order=desc&limit=30`;
      const response = await axios.get(url, { timeout: 5000 });

      if (response.data && Array.isArray(response.data.observations)) {
        return response.data.observations
          .filter((obs: any) => obs.value !== '.' && !isNaN(parseFloat(obs.value)))
          .map((obs: any) => ({
            date: obs.date,
            value: parseFloat(obs.value),
          }));
      }
    } catch (err: any) {
      this.logger.warn(`Failed to fetch FRED series ${seriesId} from live API: ${err.message}. Using fallback data.`);
    }

    return this.getMockFredData(seriesId);
  }

  private getMockFredData(seriesId: string): ExternalObservation[] {
    switch (seriesId) {
      case 'FEDFUNDS':
        return [
          { date: '2026-05-01', value: 5.33 },
          { date: '2026-06-01', value: 5.33 },
          { date: '2026-07-01', value: 5.33 },
          { date: '2026-08-01', value: 5.08 },
        ];
      case 'CPIAUCSL':
        return [
          { date: '2026-05-01', value: 314.069 },
          { date: '2026-06-01', value: 314.140 },
          { date: '2026-07-01', value: 314.540 },
          { date: '2026-08-01', value: 314.796 },
        ];
      case 'DGS10':
        return [
          { date: '2026-08-20', value: 3.82 },
          { date: '2026-08-21', value: 3.80 },
          { date: '2026-08-22', value: 3.80 },
          { date: '2026-08-23', value: 3.80 },
          { date: '2026-08-24', value: 3.84 },
        ];
      default:
        return [
          { date: '2026-08-24', value: 100.0 },
        ];
    }
  }
}
