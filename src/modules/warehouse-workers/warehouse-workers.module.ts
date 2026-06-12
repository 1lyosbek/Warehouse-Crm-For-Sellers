import { Module } from '@nestjs/common';
import { WarehouseWorkersService } from './warehouse-workers.service';
import { WarehouseWorkersController } from './warehouse-workers.controller';

@Module({
  controllers: [WarehouseWorkersController],
  providers: [WarehouseWorkersService],
})
export class WarehouseWorkersModule {}
