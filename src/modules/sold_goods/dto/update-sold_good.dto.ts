import { PartialType } from '@nestjs/swagger';
import { CreateSoldGoodDto } from './create-sold_good.dto';

export class UpdateSoldGoodDto extends PartialType(CreateSoldGoodDto) {}
