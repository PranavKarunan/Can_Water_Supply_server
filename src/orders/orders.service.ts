import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private ordersRepo: Repository<Order>,
    ) { }

    async create(data: Partial<Order>): Promise<Order> {
        const order = this.ordersRepo.create(data);
        return this.ordersRepo.save(order);
    }

    async findAll(): Promise<Order[]> {
        return this.ordersRepo.find({
            relations: ['customer', 'deliveryPartner', 'payment'],
        });
    }

    async findOne(id: number): Promise<Order | null> {
        return this.ordersRepo.findOne({
            where: { id },
            relations: ['customer', 'deliveryPartner', 'payment'],
        });
    }
}
