import { ApiProperty } from '@nestjs/swagger';
import { CreateAddressDto } from 'src/address/dto/create-address.dto';

export class CreateCustomerDto {
    @ApiProperty()
    name: string;

    @ApiProperty()
    phone: string;

    @ApiProperty({ example: 1, description: 'Area ID' })
    areaId: number;

    @ApiProperty({ type: [CreateAddressDto], required: false })
    addresses?: CreateAddressDto[];
}