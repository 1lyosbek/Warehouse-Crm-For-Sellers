import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IManagersRepository } from './interface/managers-repository.interface';
import { ManagerEntity } from './entities/manager.entity';
import { UpdateManagerDto } from './dto/update-manager.dto';

export class ManagersEntity implements IManagersRepository {
  constructor(
    @InjectRepository(ManagerEntity)
    private userRepository: Repository<ManagerEntity>,
  ) {}

  // Create a new manager

  async createManager(entity: ManagerEntity): Promise<ManagerEntity> {
    return await this.userRepository.save(entity);
  }

  // Get all managers

  async getAllManagers(): Promise<ManagerEntity[]> {
    return await this.userRepository.find();
  }

  // Get one manager by id

  async getOneManager(id: number): Promise<ManagerEntity | null> {
    return await this.userRepository.findOneBy({ id });
  }

  // Find manager by username

  async findByUserName(username: string): Promise<ManagerEntity | null> {
    return await this.userRepository.findOneBy({ username });
  }

  // Update manager
  async updateManager(entity: UpdateManagerDto): Promise<ManagerEntity> {
    return await this.userRepository.save(entity);
  }

  // Delete manager

  async deleteManager(id: number): Promise<ManagerEntity | null> {
    const foundUser = await this.getOneManager(id);
    await this.userRepository.delete({ id });
    return foundUser;
  }
}
