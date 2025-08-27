import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomersModule } from './customers/customers.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { DeliveryPartnersModule } from './delivery-partners/delivery-partners.module';
import { AreasModule } from './areas/areas.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'can_water_db',
      autoLoadEntities: true, // <-- loads all entities automatically
      synchronize: true, // dev only
    }),
    CustomersModule,
    OrdersModule,
    PaymentsModule,
    DeliveryPartnersModule,
    AreasModule,
  ],
})
export class AppModule { }
