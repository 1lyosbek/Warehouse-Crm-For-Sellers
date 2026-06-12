import { InjectRepository } from '@nestjs/typeorm';
import { IAgentsRepository } from './interface/agents-repository.interface';
import { AgentsEntity } from './entities/agent.entity';
import { Repository } from 'typeorm';

export class AgentsRepository implements IAgentsRepository {
  constructor(
    @InjectRepository(AgentsEntity)
    private agentsRepository: Repository<AgentsEntity>,
  ) {}

  async getAllAgents(): Promise<Array<AgentsEntity>> {
    return await this.agentsRepository.find();
  }

  async createAgent(entity: AgentsEntity): Promise<AgentsEntity> {
    return await this.agentsRepository.save(entity);
  }

  async getOneAgent(id: number): Promise<AgentsEntity | null> {
    return await this.agentsRepository.findOneBy({ id });
  }

  async updateAgent(entity: AgentsEntity): Promise<AgentsEntity> {
    return await this.agentsRepository.save(entity);
  }

  async deleteAgent(entity: AgentsEntity): Promise<AgentsEntity> {
    return await this.agentsRepository.remove(entity);
  }
}
