import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like, LessThanOrEqual, MoreThanOrEqual, IsNull } from 'typeorm';
import { Lancamento } from '../../entities/lancamento.entity';
import { Pessoa } from '../../entities/pessoa.entity';
import { CreateLancamentoDto, UpdateLancamentoDto, LancamentoFilterDto } from './dto/create-lancamento.dto';
import { PaginatedResult } from '../../common/interfaces/paginated-result.interface';

@Injectable()
export class LancamentosService {
  constructor(
    @InjectRepository(Lancamento)
    private readonly lancamentoRepository: Repository<Lancamento>,
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
  ) {}

  async findAll(filter: LancamentoFilterDto, page = 0, size = 20): Promise<PaginatedResult<Lancamento>> {
    const queryBuilder = this.lancamentoRepository
      .createQueryBuilder('lancamento')
      .leftJoinAndSelect('lancamento.categoria', 'categoria')
      .leftJoinAndSelect('lancamento.pessoa', 'pessoa')
      .orderBy('lancamento.dataVencimento', 'ASC');

    if (filter.descricao) {
      queryBuilder.andWhere('lancamento.descricao LIKE :descricao', {
        descricao: `%${filter.descricao}%`,
      });
    }

    if (filter.dataVencimentoDe) {
      queryBuilder.andWhere('lancamento.dataVencimento >= :de', {
        de: filter.dataVencimentoDe,
      });
    }

    if (filter.dataVencimentoAte) {
      queryBuilder.andWhere('lancamento.dataVencimento <= :ate', {
        ate: filter.dataVencimentoAte,
      });
    }

    const total = await queryBuilder.getCount();
    const lancamentos = await queryBuilder.skip(page * size).take(size).getMany();

    return {
      content: lancamentos,
      totalElements: total,
      totalPages: Math.ceil(total / size),
      size,
      number: page,
    };
  }

  async findResumo(filter: LancamentoFilterDto, page = 0, size = 20): Promise<PaginatedResult<any>> {
    const result = await this.findAll(filter, page, size);

    const content = result.content.map((l) => ({
      codigo: l.codigo,
      descricao: l.descricao,
      dataVencimento: l.dataVencimento,
      dataPagamento: l.dataPagamento,
      valor: l.valor,
      tipo: l.tipo,
      categoria: l.categoria?.nome,
      pessoa: l.pessoa?.nome,
    }));

    return { ...result, content };
  }

  async findOne(codigo: number): Promise<Lancamento> {
    const lancamento = await this.lancamentoRepository.findOne({
      where: { codigo },
      relations: ['categoria', 'pessoa'],
    });
    if (!lancamento) {
      throw new NotFoundException(`Lançamento ${codigo} não encontrado`);
    }
    return lancamento;
  }

  async create(dto: CreateLancamentoDto): Promise<Lancamento> {
    await this.validarPessoa(dto.codigoPessoa);

    const lancamento = this.lancamentoRepository.create(dto);
    const saved = await this.lancamentoRepository.save(lancamento);
    return this.findOne(saved.codigo);
  }

  async update(codigo: number, dto: UpdateLancamentoDto): Promise<Lancamento> {
    await this.findOne(codigo);
    await this.validarPessoa(dto.codigoPessoa);

    await this.lancamentoRepository.update(codigo, dto);
    return this.findOne(codigo);
  }

  async remove(codigo: number): Promise<void> {
    const lancamento = await this.findOne(codigo);
    await this.lancamentoRepository.remove(lancamento);
  }

  async estatisticasPorCategoria(mesReferencia: Date): Promise<any[]> {
    const primeiroDia = new Date(mesReferencia.getFullYear(), mesReferencia.getMonth(), 1);
    const ultimoDia = new Date(mesReferencia.getFullYear(), mesReferencia.getMonth() + 1, 0);

    const result = await this.lancamentoRepository
      .createQueryBuilder('lancamento')
      .innerJoin('lancamento.categoria', 'categoria')
      .select('categoria.nome', 'categoria')
      .addSelect('SUM(lancamento.valor)', 'total')
      .where('lancamento.dataVencimento BETWEEN :inicio AND :fim', {
        inicio: primeiroDia,
        fim: ultimoDia,
      })
      .groupBy('categoria.codigo')
      .getRawMany();

    return result;
  }

  async estatisticasPorDia(mesReferencia: Date): Promise<any[]> {
    const primeiroDia = new Date(mesReferencia.getFullYear(), mesReferencia.getMonth(), 1);
    const ultimoDia = new Date(mesReferencia.getFullYear(), mesReferencia.getMonth() + 1, 0);

    const result = await this.lancamentoRepository
      .createQueryBuilder('lancamento')
      .select('lancamento.tipo', 'tipo')
      .addSelect('lancamento.dataVencimento', 'dia')
      .addSelect('SUM(lancamento.valor)', 'total')
      .where('lancamento.dataVencimento BETWEEN :inicio AND :fim', {
        inicio: primeiroDia,
        fim: ultimoDia,
      })
      .groupBy('lancamento.tipo')
      .addGroupBy('lancamento.dataVencimento')
      .orderBy('lancamento.dataVencimento', 'ASC')
      .getRawMany();

    return result;
  }

  private async validarPessoa(codigoPessoa: number): Promise<void> {
    const pessoa = await this.pessoaRepository.findOne({ where: { codigo: codigoPessoa } });
    if (!pessoa || !pessoa.ativo) {
      throw new BadRequestException('Pessoa inexistente ou inativa');
    }
  }
}
