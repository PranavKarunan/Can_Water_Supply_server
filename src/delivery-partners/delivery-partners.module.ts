import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeliveryPartner } from './enitities/delivery-partners.entity';
import { DeliveryPartnersService } from './delivery-partners.service';
import { DeliveryPartnersController } from './delivery-partners.controller';
import { Area } from '../areas/entities/areas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeliveryPartner, Area])],
  providers: [DeliveryPartnersService],
  controllers: [DeliveryPartnersController],
  exports: [TypeOrmModule],  // 👈 important if other modules need this entity
})
export class DeliveryPartnersModule { }
