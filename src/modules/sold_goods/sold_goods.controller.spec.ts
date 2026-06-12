import { Test, TestingModule } from '@nestjs/testing';
import { SoldGoodsController } from './sold_goods.controller';
import { SoldGoodsService } from './sold_goods.service';

describe('SoldGoodsController', () => {
  let controller: SoldGoodsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SoldGoodsController],
      providers: [SoldGoodsService],
    }).compile();

    controller = module.get<SoldGoodsController>(SoldGoodsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
