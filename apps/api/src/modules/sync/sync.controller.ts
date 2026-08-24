import { Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SyncService } from './sync.service';

@ApiTags('Sincronização')
@Controller('sync')
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post()
  @ApiOperation({
    summary: 'Disparar sincronização com BCB e FRED',
    description: 'Consulta as APIs abertas do Banco Central do Brasil e Federal Reserve, persistindo novas observações no PostgreSQL.',
  })
  @ApiResponse({ status: 200, description: 'Sincronização executada com sucesso.' })
  async triggerSync() {
    return await this.syncService.syncAll();
  }
}
