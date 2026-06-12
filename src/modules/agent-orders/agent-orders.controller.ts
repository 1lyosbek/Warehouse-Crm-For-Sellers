import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AgentOrdersService } from './agent-orders.service';
import { CreateAgentOrderDto } from './dto/create-agent-order.dto';
import { UpdateAgentOrderDto } from './dto/update-agent-order.dto';

@Controller('agent-orders')
export class AgentOrdersController {
  constructor(private readonly agentOrdersService: AgentOrdersService) {}

  @Post()
  create(@Body() createAgentOrderDto: CreateAgentOrderDto) {
    return this.agentOrdersService.create(createAgentOrderDto);
  }

  @Get()
  findAll() {
    return this.agentOrdersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.agentOrdersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAgentOrderDto: UpdateAgentOrderDto) {
    return this.agentOrdersService.update(+id, updateAgentOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.agentOrdersService.remove(+id);
  }
}
