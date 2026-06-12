import { Test, TestingModule } from '@nestjs/testing';
import { AgentOrdersController } from './agent-orders.controller';
import { AgentOrdersService } from './agent-orders.service';

describe('AgentOrdersController', () => {
  let controller: AgentOrdersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AgentOrdersController],
      providers: [AgentOrdersService],
    }).compile();

    controller = module.get<AgentOrdersController>(AgentOrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
