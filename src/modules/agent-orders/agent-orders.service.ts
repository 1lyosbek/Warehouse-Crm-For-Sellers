import { Injectable } from '@nestjs/common';
import { CreateAgentOrderDto } from './dto/create-agent-order.dto';
import { UpdateAgentOrderDto } from './dto/update-agent-order.dto';

@Injectable()
export class AgentOrdersService {
  create(createAgentOrderDto: CreateAgentOrderDto) {
    return 'This action adds a new agentOrder';
  }

  findAll() {
    return `This action returns all agentOrders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} agentOrder`;
  }

  update(id: number, updateAgentOrderDto: UpdateAgentOrderDto) {
    return `This action updates a #${id} agentOrder`;
  }

  remove(id: number) {
    return `This action removes a #${id} agentOrder`;
  }
}
