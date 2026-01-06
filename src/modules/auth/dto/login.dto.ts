import { IsNotEmpty, IsString, IsEmail } from 'class-validator';

export class LoginDto {
  @IsNotEmpty()
  @IsEmail()
  username: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}

export class TokenResponseDto {
  access_token: string;
  token_type: string;
  expires_in: number;
}
