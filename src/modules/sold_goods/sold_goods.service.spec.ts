import { Test, TestingModule } from '@nestjs/testing';
import { SoldGoodsService } from './sold_goods.service';

describe('SoldGoodsService', () => {
  let service: SoldGoodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SoldGoodsService],
    }).compile();

    service = module.get<SoldGoodsService>(SoldGoodsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
