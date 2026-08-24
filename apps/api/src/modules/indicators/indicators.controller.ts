import { Controller, Get, Post, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { IndicatorsService } from './indicators.service';

@ApiTags('Indicadores')
@Controller('indicators')
export class IndicatorsController {
  constructor(private readonly indicatorsService: IndicatorsService) {}

  @Get()
  @ApiOperation({
    summary: 'Listar todos os indicadores macroeconômicos e cambiais',
    description: 'Retorna a lista de indicadores com a última cotação, cotação anterior e variação percentual calculada.',
  })
  @ApiQuery({ name: 'category', required: false, description: 'Filtro por categoria (ex: fx, macro-br, macro-us)' })
  @ApiQuery({ name: 'favoritesOnly', required: false, type: Boolean, description: 'Filtrar apenas séries marcadas como favoritas' })
  @ApiResponse({ status: 200, description: 'Lista de indicadores recuperada com sucesso.' })
  async getIndicators(
    @Query('category') category?: string,
    @Query('favoritesOnly') favoritesOnly?: string,
  ) {
    const isFavOnly = favoritesOnly === 'true' || favoritesOnly === '1';
    return await this.indicatorsService.findAll(category, isFavOnly);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obter detalhes e histórico de um indicador',
    description: 'Retorna metadados completos, limitações metodológicas e histórico de observações persistidas.',
  })
  @ApiParam({ name: 'id', description: 'ID único ou Código da série (ex: USD_BRL, SELIC, CPIAUCSL)' })
  @ApiResponse({ status: 200, description: 'Detalhes do indicador recuperados com sucesso.' })
  @ApiResponse({ status: 404, description: 'Indicador não encontrado.' })
  async getIndicatorById(@Param('id') id: string) {
    return await this.indicatorsService.findOne(id);
  }

  @Post(':id/favorite')
  @ApiOperation({
    summary: 'Alternar status de favorito',
    description: 'Marca ou desmarca um indicador como favorito do usuário.',
  })
  @ApiParam({ name: 'id', description: 'ID único ou Código da série' })
  @ApiResponse({ status: 200, description: 'Status de favorito atualizado com sucesso.' })
  @ApiResponse({ status: 404, description: 'Indicador não encontrado.' })
  async toggleFavorite(@Param('id') id: string) {
    return await this.indicatorsService.toggleFavorite(id);
  }
}
