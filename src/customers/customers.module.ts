import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { Area } from '../areas/entities/areas.entity';
import { Order } from '../orders/entities/order.entity';
import { Address } from '../address/entities/address.entities';

@Module({
  imports: [TypeOrmModule.forFeature([Customer, Area, Order, Address])], // 👈 include both
  controllers: [CustomersController],
  providers: [CustomersService],
  exports: [CustomersService],
})
export class CustomersModule { }
