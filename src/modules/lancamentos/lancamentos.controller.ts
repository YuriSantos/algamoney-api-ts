import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { LancamentosService } from './lancamentos.service';
import { CreateLancamentoDto, UpdateLancamentoDto, LancamentoFilterDto } from './dto/create-lancamento.dto';
import { Lancamento } from '../../entities/lancamento.entity';
import { PermissionGuard, RequirePermission } from '../../common/guards/permission.guard';

@Controller('lancamentos')
@UseGuards(AuthGuard('jwt'), PermissionGuard)
export class LancamentosController {
  constructor(private readonly lancamentosService: LancamentosService) {}

  @Get()
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async findAll(
    @Query('descricao') descricao?: string,
    @Query('dataVencimentoDe') dataVencimentoDe?: string,
    @Query('dataVencimentoAte') dataVencimentoAte?: string,
    @Query('page') page = 0,
    @Query('size') size = 20,
  ) {
    const filter: LancamentoFilterDto = { descricao, dataVencimentoDe, dataVencimentoAte };
    return this.lancamentosService.findAll(filter, +page, +size);
  }

  @Get('resumo')
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async findResumo(
    @Query('descricao') descricao?: string,
    @Query('dataVencimentoDe') dataVencimentoDe?: string,
    @Query('dataVencimentoAte') dataVencimentoAte?: string,
    @Query('page') page = 0,
    @Query('size') size = 20,
  ) {
    const filter: LancamentoFilterDto = { descricao, dataVencimentoDe, dataVencimentoAte };
    return this.lancamentosService.findResumo(filter, +page, +size);
  }

  @Get('estatisticas/por-categoria')
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async estatisticasPorCategoria(@Query('mesReferencia') mesReferencia: string) {
    if (!mesReferencia) {
      throw new BadRequestException('Parâmetro mesReferencia é obrigatório');
    }
    return this.lancamentosService.estatisticasPorCategoria(new Date(mesReferencia));
  }

  @Get('estatisticas/por-dia')
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async estatisticasPorDia(@Query('mesReferencia') mesReferencia: string) {
    if (!mesReferencia) {
      throw new BadRequestException('Parâmetro mesReferencia é obrigatório');
    }
    return this.lancamentosService.estatisticasPorDia(new Date(mesReferencia));
  }

  @Get('relatorios/por-pessoa')
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async relatorioPorPessoa() {
    throw new BadRequestException('Relatório PDF não implementado');
  }

  @Get(':codigo')
  @RequirePermission('ROLE_PESQUISAR_LANCAMENTO')
  async findOne(@Param('codigo', ParseIntPipe) codigo: number): Promise<Lancamento> {
    return this.lancamentosService.findOne(codigo);
  }

  @Post()
  @RequirePermission('ROLE_CADASTRAR_LANCAMENTO')
  async create(@Body() dto: CreateLancamentoDto): Promise<Lancamento> {
    return this.lancamentosService.create(dto);
  }

  @Put(':codigo')
  @RequirePermission('ROLE_CADASTRAR_LANCAMENTO')
  async update(
    @Param('codigo', ParseIntPipe) codigo: number,
    @Body() dto: UpdateLancamentoDto,
  ): Promise<Lancamento> {
    return this.lancamentosService.update(codigo, dto);
  }

  @Delete(':codigo')
  @RequirePermission('ROLE_REMOVER_LANCAMENTO')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('codigo', ParseIntPipe) codigo: number): Promise<void> {
    return this.lancamentosService.remove(codigo);
  }
}
