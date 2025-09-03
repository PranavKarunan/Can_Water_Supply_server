import { PartialType } from '@nestjs/mapped-types';
import { CreateCustomerDto } from './create-customer.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateAddressDto } from '../../address/dto/create-address.dto';
export class UpdateCustomerDto extends PartialType(CreateCustomerDto) {
    @ApiPropertyOptional({ type: [CreateAddressDto], description: 'Updated addresses (optional)' })
    addresses?: CreateAddressDto[];
}
