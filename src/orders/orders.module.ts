import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Order } from './entities/order.entity';
import { Customer } from '../customers/entities/customer.entity';
import { DeliveryPartner } from '../delivery-partners/enitities/delivery-partners.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Customer, DeliveryPartner])], // 👈 include all related entities
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule { }
