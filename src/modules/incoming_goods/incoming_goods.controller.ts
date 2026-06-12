import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IncomingGoodsService } from './incoming_goods.service';
import { CreateIncomingGoodDto } from './dto/create-incoming_good.dto';
import { UpdateIncomingGoodDto } from './dto/update-incoming_good.dto';

@Controller('incoming-goods')
export class IncomingGoodsController {
  constructor(private readonly incomingGoodsService: IncomingGoodsService) {}

  @Post()
  create(@Body() createIncomingGoodDto: CreateIncomingGoodDto) {
    return this.incomingGoodsService.create(createIncomingGoodDto);
  }

  @Get()
  findAll() {
    return this.incomingGoodsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.incomingGoodsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIncomingGoodDto: UpdateIncomingGoodDto) {
    return this.incomingGoodsService.update(+id, updateIncomingGoodDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.incomingGoodsService.remove(+id);
  }
}
