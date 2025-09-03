import { ApiProperty } from '@nestjs/swagger';

export class CreateAddressDto {
    @ApiProperty()
    houseName: string;

    @ApiProperty()
    landmark: string;

    @ApiProperty()
    postOffice: string;

    @ApiProperty()
    pinCode: string;

    @ApiProperty({ example: 1, description: 'Customer ID to link this address' })
    customerId: number;
}
