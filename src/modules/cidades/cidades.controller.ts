import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CidadesService } from './cidades.service';
import { Cidade } from '../../entities/cidade.entity';

@Controller('cidades')
@UseGuards(AuthGuard('jwt'))
export class CidadesController {
  constructor(private readonly cidadesService: CidadesService) {}

  @Get()
  async findAll(@Query('estado') estado?: string): Promise<Cidade[]> {
    return this.cidadesService.findAll(estado ? +estado : undefined);
  }
}
