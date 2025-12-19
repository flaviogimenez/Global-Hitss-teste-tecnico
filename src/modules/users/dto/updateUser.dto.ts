/* eslint-disable */
import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: 'Nome completo do usuário (opcional)',
    example: 'Maria Santos Oliveira',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    description: 'Endereço de e-mail do usuário (opcional)',
    example: 'maria.oliveira@example.com',
    format: 'email',
  })
  @IsOptional()
  @IsEmail()
  email?: string;
}
