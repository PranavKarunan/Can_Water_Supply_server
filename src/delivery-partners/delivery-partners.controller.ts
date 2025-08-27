import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { DeliveryPartnersService } from './delivery-partners.service';
import { DeliveryPartner } from './delivery-partners.entity';

@Controller('delivery-partners')
export class DeliveryPartnersController {
    constructor(private readonly partnersService: DeliveryPartnersService) { }

    @Post()
    create(@Body() partnerData: Partial<DeliveryPartner>) {
        return this.partnersService.create(partnerData);
    }

    @Get()
    findAll() {
        return this.partnersService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.partnersService.findOne(id);
    }
}
