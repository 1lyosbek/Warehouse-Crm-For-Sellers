import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SoldGoodsService } from './sold_goods.service';
import { CreateSoldGoodDto } from './dto/create-sold_good.dto';
import { UpdateSoldGoodDto } from './dto/update-sold_good.dto';

@Controller('sold-goods')
export class SoldGoodsController {
  constructor(private readonly soldGoodsService: SoldGoodsService) {}

  @Post()
  create(@Body() createSoldGoodDto: CreateSoldGoodDto) {
    return this.soldGoodsService.create(createSoldGoodDto);
  }

  @Get()
  findAll() {
    return this.soldGoodsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.soldGoodsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSoldGoodDto: UpdateSoldGoodDto) {
    return this.soldGoodsService.update(+id, updateSoldGoodDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.soldGoodsService.remove(+id);
  }
}
