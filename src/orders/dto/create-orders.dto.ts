import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
    @ApiProperty({ example: 1, description: 'Customer ID placing the order' })
    customerId: number;

    @ApiProperty({ example: 2, description: 'Delivery Partner ID assigned to the order' })
    deliveryPartnerId: number;

    @ApiProperty({ example: 3, description: 'Number of water cans ordered' })
    quantity: number;
}
