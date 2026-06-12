import { Test, TestingModule } from '@nestjs/testing';
import { WarehouseWorkersService } from './warehouse-workers.service';

describe('WarehouseWorkersService', () => {
  let service: WarehouseWorkersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WarehouseWorkersService],
    }).compile();

    service = module.get<WarehouseWorkersService>(WarehouseWorkersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
