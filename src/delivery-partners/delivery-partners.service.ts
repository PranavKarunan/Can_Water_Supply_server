import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliveryPartner } from './enitities/delivery-partners.entity';
import { CreateDeliveryPartnerDto } from './dto/create-delivery-partners.dto';
import { UpdateDeliveryPartnerDto } from './dto/update-delivery-partners.dto';
import { Area } from '../areas/entities/areas.entity';

@Injectable()
export class DeliveryPartnersService {
    constructor(
        @InjectRepository(DeliveryPartner)
        private readonly partnerRepo: Repository<DeliveryPartner>,
        @InjectRepository(Area)
        private readonly areaRepo: Repository<Area>,
    ) { }

    async create(dto: CreateDeliveryPartnerDto) {
        const area = await this.areaRepo.findOne({ where: { id: dto.areaId } });
        if (!area) throw new NotFoundException(`Area ${dto.areaId} not found`);

        const partner = this.partnerRepo.create({ ...dto, area });
        return this.partnerRepo.save(partner);
    }

    findOne(id: number) {
        return this.partnerRepo.findOne({ where: { id }, relations: ['area', 'orders'] });
    }

    async update(id: number, dto: UpdateDeliveryPartnerDto) {
        const partner = await this.findOne(id);
        if (!partner) throw new NotFoundException(`Partner ${id} not found`);

        if (dto.areaId) {
            const area = await this.areaRepo.findOne({ where: { id: dto.areaId } });
            if (!area) throw new NotFoundException(`Area ${dto.areaId} not found`);
            partner.area = area;
        }

        Object.assign(partner, dto);
        return this.partnerRepo.save(partner);
    }

    async remove(id: number) {
        const partner = await this.findOne(id);
        if (!partner) throw new NotFoundException(`Partner ${id} not found`);
        return this.partnerRepo.remove(partner);
    }
}
