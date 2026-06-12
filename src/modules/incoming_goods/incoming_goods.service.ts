import { Injectable } from '@nestjs/common';
import { CreateIncomingGoodDto } from './dto/create-incoming_good.dto';
import { UpdateIncomingGoodDto } from './dto/update-incoming_good.dto';

@Injectable()
export class IncomingGoodsService {
  create(createIncomingGoodDto: CreateIncomingGoodDto) {
    return 'This action adds a new incomingGood';
  }

  findAll() {
    return `This action returns all incomingGoods`;
  }

  findOne(id: number) {
    return `This action returns a #${id} incomingGood`;
  }

  update(id: number, updateIncomingGoodDto: UpdateIncomingGoodDto) {
    return `This action updates a #${id} incomingGood`;
  }

  remove(id: number) {
    return `This action removes a #${id} incomingGood`;
  }
}
