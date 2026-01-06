import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Cidade } from './cidade.entity';
import { Contato } from './contato.entity';
import { Lancamento } from './lancamento.entity';

@Entity('pessoa')
export class Pessoa {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ default: true })
  ativo: boolean;

  @Column({ length: 100, nullable: true })
  logradouro: string;

  @Column({ length: 20, nullable: true })
  numero: string;

  @Column({ length: 100, nullable: true })
  complemento: string;

  @Column({ length: 100, nullable: true })
  bairro: string;

  @Column({ length: 10, nullable: true })
  cep: string;

  @Column({ name: 'codigo_cidade', nullable: true })
  codigoCidade: number;

  @ManyToOne(() => Cidade, (cidade) => cidade.pessoas)
  @JoinColumn({ name: 'codigo_cidade' })
  cidade: Cidade;

  @OneToMany(() => Contato, (contato) => contato.pessoa, { cascade: true })
  contatos: Contato[];

  @OneToMany(() => Lancamento, (lancamento) => lancamento.pessoa)
  lancamentos: Lancamento[];
}
