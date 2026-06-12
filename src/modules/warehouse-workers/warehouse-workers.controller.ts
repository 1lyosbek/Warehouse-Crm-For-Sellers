import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { WarehouseWorkersService } from './warehouse-workers.service';
import { CreateWarehouseWorkerDto } from './dto/create-warehouse-worker.dto';
import { UpdateWarehouseWorkerDto } from './dto/update-warehouse-worker.dto';

@Controller('warehouse-workers')
export class WarehouseWorkersController {
  constructor(private readonly warehouseWorkersService: WarehouseWorkersService) {}

  @Post()
  create(@Body() createWarehouseWorkerDto: CreateWarehouseWorkerDto) {
    return this.warehouseWorkersService.create(createWarehouseWorkerDto);
  }

  @Get()
  findAll() {
    return this.warehouseWorkersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.warehouseWorkersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWarehouseWorkerDto: UpdateWarehouseWorkerDto) {
    return this.warehouseWorkersService.update(+id, updateWarehouseWorkerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.warehouseWorkersService.remove(+id);
  }
}
