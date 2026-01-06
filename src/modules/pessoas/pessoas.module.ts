import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PessoasService } from './pessoas.service';
import { PessoasController } from './pessoas.controller';
import { Pessoa } from '../../entities/pessoa.entity';
import { Contato } from '../../entities/contato.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pessoa, Contato])],
  controllers: [PessoasController],
  providers: [PessoasService],
  exports: [PessoasService],
})
export class PessoasModule {}
