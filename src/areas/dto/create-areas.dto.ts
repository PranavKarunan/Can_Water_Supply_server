import { ApiProperty } from '@nestjs/swagger';

export class CreateAreaDto {
    @ApiProperty({ example: 'Downtown', description: 'Name of the delivery area' })
    name: string;
}
