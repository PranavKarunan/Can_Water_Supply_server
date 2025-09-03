import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
    @ApiProperty({ example: 1, description: 'Order ID for which payment is made' })
    orderId: number;

    @ApiProperty({ example: 150, description: 'Amount paid' })
    amount: number;

    @ApiProperty({ example: 'cash', description: 'Payment method (cash, UPI, card, etc.)' })
    method: string;
}
