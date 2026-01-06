import { IsNotEmpty, IsString, MaxLength, IsNumber, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { TipoLancamento } from '../../../entities/lancamento.entity';

export class CreateLancamentoDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  descricao: string;

  @IsNotEmpty()
  @IsDateString()
  dataVencimento: string;

  @IsOptional()
  @IsDateString()
  dataPagamento?: string;

  @IsNotEmpty()
  @IsNumber()
  valor: number;

  @IsOptional()
  @IsString()
  observacao?: string;

  @IsNotEmpty()
  @IsEnum(TipoLancamento)
  tipo: TipoLancamento;

  @IsNotEmpty()
  @IsNumber()
  codigoCategoria: number;

  @IsNotEmpty()
  @IsNumber()
  codigoPessoa: number;
}

export class UpdateLancamentoDto extends CreateLancamentoDto {}

export class LancamentoFilterDto {
  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsDateString()
  dataVencimentoDe?: string;

  @IsOptional()
  @IsDateString()
  dataVencimentoAte?: string;
}
