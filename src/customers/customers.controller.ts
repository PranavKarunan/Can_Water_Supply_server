import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@ApiTags('customers')
@Controller('customers')
export class CustomersController {
    constructor(private readonly customersService: CustomersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new customer' })
    create(@Body() dto: CreateCustomerDto) {
        return this.customersService.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Customers' })
    findAll() {
        return this.customersService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get customer by ID' })
    findOne(@Param('id') id: string) {
        return this.customersService.findOne(+id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update customer by ID' })
    update(@Param('id') id: string, @Body() dto: UpdateCustomerDto) {
        return this.customersService.update(+id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete customer by ID' })
    remove(@Param('id') id: string) {
        return this.customersService.remove(+id);
    }
}
