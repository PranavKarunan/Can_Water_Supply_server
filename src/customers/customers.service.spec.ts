import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Area } from '../areas/entities/areas.entity';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
    @InjectRepository(Area)
    private readonly areaRepo: Repository<Area>,
  ) { }

  async create(dto: CreateCustomerDto) {
    const area = await this.areaRepo.findOne({ where: { id: dto.areaId } });
    if (!area) throw new NotFoundException(`Area with id ${dto.areaId} not found`);

    const customer = this.customerRepo.create({ ...dto, area });
    return this.customerRepo.save(customer);
  }

  findOne(id: number) {
    return this.customerRepo.findOne({ where: { id }, relations: ['area', 'orders'] });
  }

  async update(id: number, dto: UpdateCustomerDto) {
    const customer = await this.findOne(id);
    if (!customer) throw new NotFoundException(`Customer ${id} not found`);

    if (dto.areaId) {
      const area = await this.areaRepo.findOne({ where: { id: dto.areaId } });
      if (!area) throw new NotFoundException(`Area with id ${dto.areaId} not found`);
      customer.area = area;
    }

    Object.assign(customer, dto);
    return this.customerRepo.save(customer);
  }

  async remove(id: number) {
    const customer = await this.findOne(id);
    if (!customer) throw new NotFoundException(`Customer ${id} not found`);
    return this.customerRepo.remove(customer);
  }
}
