import { Test, TestingModule } from '@nestjs/testing';
import { AgentOrdersService } from './agent-orders.service';

describe('AgentOrdersService', () => {
  let service: AgentOrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgentOrdersService],
    }).compile();

    service = module.get<AgentOrdersService>(AgentOrdersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
