import { PartialType } from '@nestjs/mapped-types';

import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateDeliveryPartnerDto } from './create-delivery-partners.dto';

export class UpdateDeliveryPartnerDto extends PartialType(CreateDeliveryPartnerDto) {
    @ApiPropertyOptional({ example: 'Updated Partner', description: 'Updated partner name' })
    name?: string;

    @ApiPropertyOptional({ example: '9999999999', description: 'Updated phone number' })
    phone?: string;

    @ApiPropertyOptional({ example: 2, description: 'Updated area ID' })
    areaId?: number;
}
