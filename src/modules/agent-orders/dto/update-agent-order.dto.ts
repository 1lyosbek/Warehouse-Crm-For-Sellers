import { PartialType } from '@nestjs/swagger';
import { CreateAgentOrderDto } from './create-agent-order.dto';

export class UpdateAgentOrderDto extends PartialType(CreateAgentOrderDto) {}
