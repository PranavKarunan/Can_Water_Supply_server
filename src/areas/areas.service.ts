import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Area } from './areas.entity';

@Injectable()
export class AreasService {
    constructor(
        @InjectRepository(Area)
        private areasRepo: Repository<Area>,
    ) { }

    async create(data: Partial<Area>): Promise<Area> {
        const area = this.areasRepo.create(data);
        return this.areasRepo.save(area);
    }

    async findAll(): Promise<Area[]> {
        return this.areasRepo.find({ relations: ['customers', 'deliveryPartners'] });
    }

    async findOne(id: number): Promise<Area | null> {
        return this.areasRepo.findOne({
            where: { id },
            relations: ['customers', 'deliveryPartners'],
        });
    }
}
