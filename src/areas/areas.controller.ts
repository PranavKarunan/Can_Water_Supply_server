import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AreasService } from './areas.service';
import { CreateAreaDto } from './dto/create-areas.dto';
import { UpdateAreaDto } from './dto/update-areas.dto';

@ApiTags('areas')
@Controller('areas')
export class AreasController {
    constructor(private readonly areasService: AreasService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new area' })
    create(@Body() dto: CreateAreaDto) {
        return this.areasService.create(dto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get area details by ID' })
    findOne(@Param('id') id: string) {
        return this.areasService.findOne(+id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update area details' })
    update(@Param('id') id: string, @Body() dto: UpdateAreaDto) {
        return this.areasService.update(+id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an area' })
    remove(@Param('id') id: string) {
        return this.areasService.remove(+id);
    }
}
