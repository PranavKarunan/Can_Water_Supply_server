import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DeliveryPartnersService } from './delivery-partners.service';
import { CreateDeliveryPartnerDto } from './dto/create-delivery-partners.dto';
import { UpdateDeliveryPartnerDto } from './dto/update-delivery-partners.dto';

@ApiTags('delivery-partners')
@Controller('delivery-partners')
export class DeliveryPartnersController {
    constructor(private readonly dpService: DeliveryPartnersService) { }

    @Post()
    @ApiOperation({ summary: 'Register a new delivery partner' })
    create(@Body() dto: CreateDeliveryPartnerDto) {
        return this.dpService.create(dto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get delivery partner details by ID' })
    findOne(@Param('id') id: string) {
        return this.dpService.findOne(+id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update delivery partner details' })
    update(@Param('id') id: string, @Body() dto: UpdateDeliveryPartnerDto) {
        return this.dpService.update(+id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remove delivery partner' })
    remove(@Param('id') id: string) {
        return this.dpService.remove(+id);
    }
}
