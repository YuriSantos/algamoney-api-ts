import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Categoria } from './categoria.entity';
import { Pessoa } from './pessoa.entity';

export enum TipoLancamento {
  RECEITA = 'RECEITA',
  DESPESA = 'DESPESA',
}

@Entity('lancamento')
export class Lancamento {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 100 })
  descricao: string;

  @Column({ name: 'data_vencimento', type: 'date' })
  dataVencimento: Date;

  @Column({ name: 'data_pagamento', type: 'date', nullable: true })
  dataPagamento: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valor: number;

  @Column({ type: 'text', nullable: true })
  observacao: string;

  @Column({ type: 'enum', enum: TipoLancamento, default: TipoLancamento.DESPESA })
  tipo: TipoLancamento;

  @Column({ length: 255, nullable: true })
  anexo: string;

  @Column({ name: 'codigo_categoria' })
  codigoCategoria: number;

  @Column({ name: 'codigo_pessoa' })
  codigoPessoa: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.lancamentos)
  @JoinColumn({ name: 'codigo_categoria' })
  categoria: Categoria;

  @ManyToOne(() => Pessoa, (pessoa) => pessoa.lancamentos)
  @JoinColumn({ name: 'codigo_pessoa' })
  pessoa: Pessoa;
}
