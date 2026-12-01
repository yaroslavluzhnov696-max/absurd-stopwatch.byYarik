import { IsString, MinLength } from 'class-validator';

export class AuthDto {
  @IsString()
  @MinLength(3, { message: 'Логин должен быть не короче 3 символов' })
  username: string;

  @IsString()
  @MinLength(4, { message: 'Пароль должен быть не короче 4 символов' })
  password: string;
}