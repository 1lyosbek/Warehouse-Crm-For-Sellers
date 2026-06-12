import { Injectable } from '@nestjs/common';
import { CreateSoldGoodDto } from './dto/create-sold_good.dto';
import { UpdateSoldGoodDto } from './dto/update-sold_good.dto';

@Injectable()
export class SoldGoodsService {
  create(createSoldGoodDto: CreateSoldGoodDto) {
    return 'This action adds a new soldGood';
  }

  findAll() {
    return `This action returns all soldGoods`;
  }

  findOne(id: number) {
    return `This action returns a #${id} soldGood`;
  }

  update(id: number, updateSoldGoodDto: UpdateSoldGoodDto) {
    return `This action updates a #${id} soldGood`;
  }

  remove(id: number) {
    return `This action removes a #${id} soldGood`;
  }
}
