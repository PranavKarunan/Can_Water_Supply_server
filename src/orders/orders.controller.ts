import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-orders.dto';
import { UpdateOrderDto } from './dto/update-orders.dto';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    @ApiOperation({ summary: 'Place a new order' })
    create(@Body() dto: CreateOrderDto) {
        return this.ordersService.create(dto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get order details by ID' })
    findOne(@Param('id') id: string) {
        return this.ordersService.findOne(+id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update order by ID' })
    update(@Param('id') id: string, @Body() dto: UpdateOrderDto) {
        return this.ordersService.update(+id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Cancel/Delete an order by ID' })
    remove(@Param('id') id: string) {
        return this.ordersService.remove(+id);
    }
}
