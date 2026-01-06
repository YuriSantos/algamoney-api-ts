import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  IsBoolean,
  IsOptional,
  IsNumber,
  IsArray,
  ValidateNested,
  IsEmail,
} from 'class-validator';

export class CreateContatoDto {
  @IsOptional()
  @IsNumber()
  codigo?: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  nome: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefone?: string;
}

export class CreatePessoaDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  nome: string;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean = true;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  logradouro?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  numero?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  complemento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  bairro?: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  cep?: string;

  @IsOptional()
  @IsNumber()
  codigoCidade?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateContatoDto)
  contatos?: CreateContatoDto[];
}

export class UpdatePessoaDto extends CreatePessoaDto {}

export class UpdateAtivoDto {
  @IsNotEmpty()
  @IsBoolean()
  ativo: boolean;
}
