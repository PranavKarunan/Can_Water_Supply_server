import { PartialType } from '@nestjs/mapped-types';
import { CreateAreaDto } from './create-areas.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateAreaDto extends PartialType(CreateAreaDto) {
    @ApiPropertyOptional({ example: 'Uptown', description: 'Updated area name' })
    name?: string;
}
