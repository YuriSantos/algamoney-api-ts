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
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PessoasService } from './pessoas.service';
import { CreatePessoaDto, UpdatePessoaDto, UpdateAtivoDto } from './dto/create-pessoa.dto';
import { Pessoa } from '../../entities/pessoa.entity';
import { PermissionGuard, RequirePermission } from '../../common/guards/permission.guard';

@Controller('pessoas')
@UseGuards(AuthGuard('jwt'), PermissionGuard)
export class PessoasController {
  constructor(private readonly pessoasService: PessoasService) {}

  @Get()
  @RequirePermission('ROLE_PESQUISAR_PESSOA')
  async findAll(
    @Query('nome') nome?: string,
    @Query('page') page = 0,
    @Query('size') size = 20,
  ) {
    return this.pessoasService.findAll(nome, +page, +size);
  }

  @Get(':codigo')
  @RequirePermission('ROLE_PESQUISAR_PESSOA')
  async findOne(@Param('codigo', ParseIntPipe) codigo: number): Promise<Pessoa> {
    return this.pessoasService.findOne(codigo);
  }

  @Post()
  @RequirePermission('ROLE_CADASTRAR_PESSOA')
  async create(@Body() dto: CreatePessoaDto): Promise<Pessoa> {
    return this.pessoasService.create(dto);
  }

  @Put(':codigo')
  @RequirePermission('ROLE_CADASTRAR_PESSOA')
  async update(
    @Param('codigo', ParseIntPipe) codigo: number,
    @Body() dto: UpdatePessoaDto,
  ): Promise<Pessoa> {
    return this.pessoasService.update(codigo, dto);
  }

  @Delete(':codigo')
  @RequirePermission('ROLE_REMOVER_PESSOA')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('codigo', ParseIntPipe) codigo: number): Promise<void> {
    return this.pessoasService.remove(codigo);
  }

  @Put(':codigo/ativo')
  @RequirePermission('ROLE_CADASTRAR_PESSOA')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateAtivo(
    @Param('codigo', ParseIntPipe) codigo: number,
    @Body() dto: UpdateAtivoDto,
  ): Promise<void> {
    return this.pessoasService.updateAtivo(codigo, dto.ativo);
  }
}
