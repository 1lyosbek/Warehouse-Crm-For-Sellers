import { Test, TestingModule } from '@nestjs/testing';
import { WarehouseWorkersController } from './warehouse-workers.controller';
import { WarehouseWorkersService } from './warehouse-workers.service';

describe('WarehouseWorkersController', () => {
  let controller: WarehouseWorkersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WarehouseWorkersController],
      providers: [WarehouseWorkersService],
    }).compile();

    controller = module.get<WarehouseWorkersController>(WarehouseWorkersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
