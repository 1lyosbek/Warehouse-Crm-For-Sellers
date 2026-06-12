import { PartialType } from '@nestjs/swagger';
import { CreateIncomingGoodDto } from './create-incoming_good.dto';

export class UpdateIncomingGoodDto extends PartialType(CreateIncomingGoodDto) {}
