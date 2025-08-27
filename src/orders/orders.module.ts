import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { DeliveryPartner } from '../delivery-partners/delivery-partners.entity';
import { Payment } from '../payments/payments.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, DeliveryPartner, Payment])],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule { }

