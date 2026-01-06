import { Controller, Get, Post, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CategoriasService } from './categorias.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { Categoria } from '../../entities/categoria.entity';
import { PermissionGuard, RequirePermission } from '../../common/guards/permission.guard';

@Controller('categorias')
@UseGuards(AuthGuard('jwt'), PermissionGuard)
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get()
  @RequirePermission('ROLE_PESQUISAR_CATEGORIA')
  async findAll(): Promise<Categoria[]> {
    return this.categoriasService.findAll();
  }

  @Get(':codigo')
  @RequirePermission('ROLE_PESQUISAR_CATEGORIA')
  async findOne(@Param('codigo', ParseIntPipe) codigo: number): Promise<Categoria> {
    return this.categoriasService.findOne(codigo);
  }

  @Post()
  @RequirePermission('ROLE_CADASTRAR_CATEGORIA')
  async create(@Body() dto: CreateCategoriaDto): Promise<Categoria> {
    return this.categoriasService.create(dto);
  }
}
