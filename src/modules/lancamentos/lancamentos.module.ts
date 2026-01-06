import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LancamentosService } from './lancamentos.service';
import { LancamentosController } from './lancamentos.controller';
import { Lancamento } from '../../entities/lancamento.entity';
import { Pessoa } from '../../entities/pessoa.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Lancamento, Pessoa])],
  controllers: [LancamentosController],
  providers: [LancamentosService],
  exports: [LancamentosService],
})
export class LancamentosModule {}
