import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payments.entity';

@Injectable()
export class PaymentsService {
    constructor(
        @InjectRepository(Payment)
        private paymentsRepo: Repository<Payment>,
    ) { }

    async create(data: Partial<Payment>): Promise<Payment> {
        const payment = this.paymentsRepo.create(data);
        return this.paymentsRepo.save(payment);
    }

    async findAll(): Promise<Payment[]> {
        return this.paymentsRepo.find({ relations: ['order'] });
    }

    async findOne(id: number): Promise<Payment | null> {
        return this.paymentsRepo.findOne({
            where: { id },
            relations: ['order'],
        });
    }
}
