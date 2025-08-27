import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';

@Injectable()
export class CustomersService {
    constructor(
        @InjectRepository(Customer)
        private customersRepo: Repository<Customer>,
    ) { }

    async create(data: Partial<Customer>): Promise<Customer> {
        const customer = this.customersRepo.create(data);
        return this.customersRepo.save(customer);
    }

    async findAll(): Promise<Customer[]> {
        return this.customersRepo.find({ relations: ['area', 'orders'] });
    }

    async findOne(id: number): Promise<Customer | null> {
        return this.customersRepo.findOne({
            where: { id },
            relations: ['area', 'orders'],
        });
    }
}
