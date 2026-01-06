import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Lancamento } from './lancamento.entity';

@Entity('categoria')
export class Categoria {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 50 })
  nome: string;

  @OneToMany(() => Lancamento, (lancamento) => lancamento.categoria)
  lancamentos: Lancamento[];
}
