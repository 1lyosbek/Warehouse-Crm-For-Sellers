import { Module } from '@nestjs/common';
import { SoldGoodsService } from './sold_goods.service';
import { SoldGoodsController } from './sold_goods.controller';

@Module({
  controllers: [SoldGoodsController],
  providers: [SoldGoodsService],
})
export class SoldGoodsModule {}
