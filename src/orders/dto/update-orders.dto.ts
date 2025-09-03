import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-orders.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
    @ApiPropertyOptional({ example: 5, description: 'Updated quantity of water cans' })
    quantity?: number;

    @ApiPropertyOptional({ example: 3, description: 'Updated delivery partner ID' })
    deliveryPartnerId?: number;
}
