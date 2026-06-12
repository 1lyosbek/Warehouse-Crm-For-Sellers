import { Injectable } from '@nestjs/common';
import { CreateWarehouseWorkerDto } from './dto/create-warehouse-worker.dto';
import { UpdateWarehouseWorkerDto } from './dto/update-warehouse-worker.dto';

@Injectable()
export class WarehouseWorkersService {
  create(createWarehouseWorkerDto: CreateWarehouseWorkerDto) {
    return 'This action adds a new warehouseWorker';
  }

  findAll() {
    return `This action returns all warehouseWorkers`;
  }

  findOne(id: number) {
    return `This action returns a #${id} warehouseWorker`;
  }

  update(id: number, updateWarehouseWorkerDto: UpdateWarehouseWorkerDto) {
    return `This action updates a #${id} warehouseWorker`;
  }

  remove(id: number) {
    return `This action removes a #${id} warehouseWorker`;
  }
}
