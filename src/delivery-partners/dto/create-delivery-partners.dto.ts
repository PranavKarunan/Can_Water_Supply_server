import { ApiProperty } from '@nestjs/swagger';

export class CreateDeliveryPartnerDto {
    @ApiProperty({ example: 'Ravi Kumar', description: 'Name of the delivery partner' })
    name: string;

    @ApiProperty({ example: '9876543211', description: 'Phone number of the delivery partner' })
    phone: string;

    @ApiProperty({ example: 1, description: 'Area ID where this partner delivers' })
    areaId: number;
}
