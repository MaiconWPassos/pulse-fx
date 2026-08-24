import { Controller, Get, Post, Query, Param } from '@nestjs/common';
import { IndicatorsService } from './indicators.service';

@Controller('indicators')
export class IndicatorsController {
  constructor(private readonly indicatorsService: IndicatorsService) {}

  @Get()
  async getIndicators(
    @Query('category') category?: string,
    @Query('favoritesOnly') favoritesOnly?: string,
  ) {
    const isFavOnly = favoritesOnly === 'true' || favoritesOnly === '1';
    return await this.indicatorsService.findAll(category, isFavOnly);
  }

  @Get(':id')
  async getIndicatorById(@Param('id') id: string) {
    return await this.indicatorsService.findOne(id);
  }

  @Post(':id/favorite')
  async toggleFavorite(@Param('id') id: string) {
    return await this.indicatorsService.toggleFavorite(id);
  }
}
