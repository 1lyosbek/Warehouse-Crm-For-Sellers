import { Module } from '@nestjs/common';
import { IncomingGoodsService } from './incoming_goods.service';
import { IncomingGoodsController } from './incoming_goods.controller';

@Module({
  controllers: [IncomingGoodsController],
  providers: [IncomingGoodsService],
})
export class IncomingGoodsModule {}
