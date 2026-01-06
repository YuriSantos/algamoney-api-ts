import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity('permissao')
export class Permissao {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 50, unique: true })
  descricao: string;

  @ManyToMany(() => Usuario, (usuario) => usuario.permissoes)
  usuarios: Usuario[];
}
