import { Test, TestingModule } from '@nestjs/testing';
import { IncomingGoodsController } from './incoming_goods.controller';
import { IncomingGoodsService } from './incoming_goods.service';

describe('IncomingGoodsController', () => {
  let controller: IncomingGoodsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IncomingGoodsController],
      providers: [IncomingGoodsService],
    }).compile();

    controller = module.get<IncomingGoodsController>(IncomingGoodsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
