/* eslint-disable */
import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'Maria Santos',
    minLength: 1,
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Endereço de e-mail válido do usuário',
    example: 'maria.santos@example.com',
    format: 'email',
  })
  @IsEmail()
  email: string;
}
