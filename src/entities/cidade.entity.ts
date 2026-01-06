import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Estado } from './estado.entity';
import { Pessoa } from './pessoa.entity';

@Entity('cidade')
export class Cidade {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 50 })
  nome: string;

  @Column({ name: 'codigo_estado' })
  codigoEstado: number;

  @ManyToOne(() => Estado, (estado) => estado.cidades)
  @JoinColumn({ name: 'codigo_estado' })
  estado: Estado;

  @OneToMany(() => Pessoa, (pessoa) => pessoa.cidade)
  pessoas: Pessoa[];
}
