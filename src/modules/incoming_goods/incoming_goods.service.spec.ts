import { Test, TestingModule } from '@nestjs/testing';
import { IncomingGoodsService } from './incoming_goods.service';

describe('IncomingGoodsService', () => {
  let service: IncomingGoodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IncomingGoodsService],
    }).compile();

    service = module.get<IncomingGoodsService>(IncomingGoodsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
