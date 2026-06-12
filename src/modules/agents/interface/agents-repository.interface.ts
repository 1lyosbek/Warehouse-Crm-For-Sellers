import { AgentsEntity } from '../entities/agent.entity';

export interface IAgentsRepository {
  createAgent(entity: AgentsEntity): Promise<AgentsEntity>;
  getAllAgents(): Promise<Array<AgentsEntity>>;
  getOneAgent(id: number): Promise<AgentsEntity | null>;
  updateAgent(entity: AgentsEntity): Promise<AgentsEntity>;
  deleteAgent(entity: AgentsEntity): Promise<AgentsEntity>;
}
