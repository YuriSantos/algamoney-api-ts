import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Permissao } from './permissao.entity';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'codigo' })
  codigo: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 150 })
  senha: string;

  @ManyToMany(() => Permissao, (permissao) => permissao.usuarios, { eager: true })
  @JoinTable({
    name: 'usuario_permissao',
    joinColumn: { name: 'codigo_usuario', referencedColumnName: 'codigo' },
    inverseJoinColumn: { name: 'codigo_permissao', referencedColumnName: 'codigo' },
  })
  permissoes: Permissao[];

  getPermissoes(): string[] {
    return this.permissoes?.map((p) => p.descricao) || [];
  }

  hasPermissao(permissao: string): boolean {
    return this.permissoes?.some((p) => p.descricao === permissao) || false;
  }
}
