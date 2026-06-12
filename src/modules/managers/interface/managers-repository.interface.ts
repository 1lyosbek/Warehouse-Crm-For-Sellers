import { UpdateManagerDto } from '../dto/update-manager.dto';
import { ManagerEntity } from '../entities/manager.entity';

export interface IManagersRepository {
  createManager(entity: ManagerEntity): Promise<ManagerEntity>;
  getAllManagers(): Promise<Array<ManagerEntity>>;
  getOneManager(id: number): Promise<ManagerEntity | null>;
  findByUserName(username: string): Promise<ManagerEntity | null>;
  updateManager(entity: UpdateManagerDto): Promise<ManagerEntity>;
  deleteManager(id: number): Promise<ManagerEntity | null>;
}
