import { PartialType } from '@nestjs/swagger';
import { CreateWarehouseWorkerDto } from './create-warehouse-worker.dto';

export class UpdateWarehouseWorkerDto extends PartialType(CreateWarehouseWorkerDto) {}
