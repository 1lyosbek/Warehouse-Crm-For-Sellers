import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../library/baseEntity';

@Entity('managers')
export class ManagerEntity extends BaseEntity {
  @Column({ name: 'first_name', type: 'varchar', nullable: false })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar', nullable: false })
  lastName: string;

  @Column({ type: 'varchar', length: 255, nullable: false, unique: true })
  username: string;

  @Column({ type: 'varchar', nullable: false })
  password: string;

  @Column({ name: 'phone_number', type: 'varchar', nullable: false })
  phoneNumber: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: false,
    nullable: true,
  })
  isActive: boolean;
}
