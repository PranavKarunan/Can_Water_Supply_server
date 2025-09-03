import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payments.entity';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Payment])],  // 👈 this line is critical
  providers: [PaymentsService],
  controllers: [PaymentsController],
  exports: [TypeOrmModule], // 👈 export if used in other modules
})
export class PaymentsModule { }
