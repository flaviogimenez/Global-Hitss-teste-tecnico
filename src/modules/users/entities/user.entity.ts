/* eslint-disable */
import { ApiProperty } from '@nestjs/swagger';

export class UserEntity {
    @ApiProperty({
        description: 'ID único do usuário (UUID)',
        example: '550e8400-e29b-41d4-a716-446655440000',
    })
    id: string;

    @ApiProperty({
        description: 'Nome completo do usuário',
        example: 'João Silva',
    })
    name: string;

    @ApiProperty({
        description: 'Endereço de e-mail do usuário',
        example: 'joao.silva@example.com',
    })
    email: string;

    @ApiProperty({
        description: 'Data de criação do usuário',
        example: '2024-01-15T10:30:00.000Z',
    })
    createdAt: Date;
}
