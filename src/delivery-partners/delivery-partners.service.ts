import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliveryPartner } from './delivery-partners.entity';

@Injectable()
export class DeliveryPartnersService {
    constructor(
        @InjectRepository(DeliveryPartner)
        private partnersRepo: Repository<DeliveryPartner>,
    ) { }

    async create(data: Partial<DeliveryPartner>): Promise<DeliveryPartner> {
        const partner = this.partnersRepo.create(data);
        return this.partnersRepo.save(partner);
    }

    async findAll(): Promise<DeliveryPartner[]> {
        return this.partnersRepo.find({ relations: ['area', 'orders'] });
    }

    async findOne(id: number): Promise<DeliveryPartner | null> {
        return this.partnersRepo.findOne({
            where: { id },
            relations: ['area', 'orders'],
        });
    }
}
