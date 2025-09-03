import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-orders.dto';
import { UpdateOrderDto } from './dto/update-orders.dto';
import { Customer } from '../customers/entities/customer.entity';
import { DeliveryPartner } from '../delivery-partners/enitities/delivery-partners.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepo: Repository<Order>,
        @InjectRepository(Customer)
        private readonly customerRepo: Repository<Customer>,
        @InjectRepository(DeliveryPartner)
        private readonly partnerRepo: Repository<DeliveryPartner>,
    ) { }

    async create(dto: CreateOrderDto) {
        const customer = await this.customerRepo.findOne({ where: { id: dto.customerId } });
        if (!customer) throw new NotFoundException(`Customer ${dto.customerId} not found`);

        const partner = await this.partnerRepo.findOne({ where: { id: dto.deliveryPartnerId } });
        if (!partner) throw new NotFoundException(`Delivery Partner ${dto.deliveryPartnerId} not found`);

        const order = this.orderRepo.create({ ...dto, customer, deliveryPartner: partner });
        return this.orderRepo.save(order);
    }

    findOne(id: number) {
        return this.orderRepo.findOne({ where: { id }, relations: ['customer', 'deliveryPartner'] });
    }

    async update(id: number, dto: UpdateOrderDto) {
        const order = await this.findOne(id);
        if (!order) throw new NotFoundException(`Order ${id} not found`);

        if (dto.deliveryPartnerId) {
            const partner = await this.partnerRepo.findOne({ where: { id: dto.deliveryPartnerId } });
            if (!partner) throw new NotFoundException(`Delivery Partner ${dto.deliveryPartnerId} not found`);
            order.deliveryPartner = partner;
        }

        Object.assign(order, dto);
        return this.orderRepo.save(order);
    }

    async remove(id: number) {
        const order = await this.findOne(id);
        if (!order) throw new NotFoundException(`Order ${id} not found`);
        return this.orderRepo.remove(order);
    }
}
