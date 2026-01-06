import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cidade } from '../../entities/cidade.entity';

@Injectable()
export class CidadesService {
  constructor(
    @InjectRepository(Cidade)
    private readonly cidadeRepository: Repository<Cidade>,
  ) {}

  async findAll(codigoEstado?: number): Promise<Cidade[]> {
    const where = codigoEstado ? { codigoEstado } : {};
    return this.cidadeRepository.find({
      where,
      relations: ['estado'],
      order: { nome: 'ASC' },
    });
  }
}
