import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { EstadosService } from './estados.service';
import { Estado } from '../../entities/estado.entity';

@Controller('estados')
@UseGuards(AuthGuard('jwt'))
export class EstadosController {
  constructor(private readonly estadosService: EstadosService) {}

  @Get()
  async findAll(): Promise<Estado[]> {
    return this.estadosService.findAll();
  }
}
