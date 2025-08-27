import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AreasService } from './areas.service';
import { Area } from './areas.entity';

@Controller('areas')
export class AreasController {
    constructor(private readonly areasService: AreasService) { }

    @Post()
    create(@Body() areaData: Partial<Area>) {
        return this.areasService.create(areaData);
    }

    @Get()
    findAll() {
        return this.areasService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.areasService.findOne(id);
    }
}
