import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Area } from './entities/areas.entity';
import { CreateAreaDto } from './dto/create-areas.dto';
import { UpdateAreaDto } from './dto/update-areas.dto';

@Injectable()
export class AreasService {
    constructor(
        @InjectRepository(Area)
        private readonly areaRepo: Repository<Area>,
    ) { }

    create(dto: CreateAreaDto) {
        const area = this.areaRepo.create(dto);
        return this.areaRepo.save(area);
    }

    findOne(id: number) {
        return this.areaRepo.findOne({ where: { id }, relations: ['customers', 'deliveryPartners'] });
    }

    async update(id: number, dto: UpdateAreaDto) {
        const area = await this.findOne(id);
        if (!area) throw new NotFoundException(`Area ${id} not found`);

        Object.assign(area, dto);
        return this.areaRepo.save(area);
    }

    async remove(id: number) {
        const area = await this.findOne(id);
        if (!area) throw new NotFoundException(`Area ${id} not found`);
        return this.areaRepo.remove(area);
    }
}
