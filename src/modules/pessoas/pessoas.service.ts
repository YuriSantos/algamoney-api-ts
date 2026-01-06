import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, DataSource } from 'typeorm';
import { Pessoa } from '../../entities/pessoa.entity';
import { Contato } from '../../entities/contato.entity';
import { CreatePessoaDto, UpdatePessoaDto } from './dto/create-pessoa.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class PessoasService {
  constructor(
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
    @InjectRepository(Contato)
    private readonly contatoRepository: Repository<Contato>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(nome?: string, page = 0, size = 20): Promise<PaginatedResult<Pessoa>> {
    const where = nome ? { nome: Like(`%${nome}%`) } : {};

    const [pessoas, total] = await this.pessoaRepository.findAndCount({
      where,
      relations: ['contatos', 'cidade', 'cidade.estado'],
      order: { nome: 'ASC' },
      skip: page * size,
      take: size,
    });

    return {
      content: pessoas,
      totalElements: total,
      totalPages: Math.ceil(total / size),
      size,
      number: page,
    };
  }

  async findOne(codigo: number): Promise<Pessoa> {
    const pessoa = await this.pessoaRepository.findOne({
      where: { codigo },
      relations: ['contatos', 'cidade', 'cidade.estado'],
    });
    if (!pessoa) {
      throw new NotFoundException(`Pessoa ${codigo} não encontrada`);
    }
    return pessoa;
  }

  async create(dto: CreatePessoaDto): Promise<Pessoa> {
    return this.dataSource.transaction(async (manager) => {
      const { contatos, ...pessoaData } = dto;

      const pessoa = manager.create(Pessoa, pessoaData);
      const savedPessoa = await manager.save(pessoa);

      if (contatos?.length) {
        for (const contatoDto of contatos) {
          const contato = manager.create(Contato, {
            ...contatoDto,
            codigoPessoa: savedPessoa.codigo,
          });
          await manager.save(contato);
        }
      }

      return this.findOne(savedPessoa.codigo);
    });
  }

  async update(codigo: number, dto: UpdatePessoaDto): Promise<Pessoa> {
    const pessoa = await this.findOne(codigo);

    return this.dataSource.transaction(async (manager) => {
      const { contatos, ...pessoaData } = dto;

      await manager.update(Pessoa, codigo, pessoaData);

      if (contatos !== undefined) {
        const existingIds = pessoa.contatos.map((c) => c.codigo);
        const updatedIds: number[] = [];

        for (const contatoDto of contatos) {
          if (contatoDto.codigo && existingIds.includes(contatoDto.codigo)) {
            await manager.update(Contato, contatoDto.codigo, contatoDto);
            updatedIds.push(contatoDto.codigo);
          } else {
            const contato = manager.create(Contato, {
              ...contatoDto,
              codigoPessoa: codigo,
            });
            await manager.save(contato);
          }
        }

        const idsToDelete = existingIds.filter((id) => !updatedIds.includes(id));
        if (idsToDelete.length) {
          await manager.delete(Contato, idsToDelete);
        }
      }

      return this.findOne(codigo);
    });
  }

  async remove(codigo: number): Promise<void> {
    const pessoa = await this.findOne(codigo);
    await this.pessoaRepository.remove(pessoa);
  }

  async updateAtivo(codigo: number, ativo: boolean): Promise<void> {
    await this.findOne(codigo);
    await this.pessoaRepository.update(codigo, { ativo });
  }
}
