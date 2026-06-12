import { Module } from '@nestjs/common';
import { AgentOrdersService } from './agent-orders.service';
import { AgentOrdersController } from './agent-orders.controller';

@Module({
  controllers: [AgentOrdersController],
  providers: [AgentOrdersService],
})
export class AgentOrdersModule {}
