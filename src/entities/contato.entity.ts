import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Pessoa } from './pessoa.entity';

@Entity('contato')
export class Contato {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ length: 20, nullable: true })
  telefone: string;

  @Column({ name: 'codigo_pessoa' })
  codigoPessoa: number;

  @ManyToOne(() => Pessoa, (pessoa) => pessoa.contatos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'codigo_pessoa' })
  pessoa: Pessoa;
}
