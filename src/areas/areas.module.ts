import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Area } from './entities/areas.entity';
import { AreasService } from './areas.service';
import { AreasController } from './areas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Area])],  // 👈 important
  providers: [AreasService],
  controllers: [AreasController],
  exports: [TypeOrmModule],  // 👈 if other modules need Area repository
})
export class AreasModule { }
