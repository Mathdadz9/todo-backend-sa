import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ProductEntity } from '../../products/entities/product.entity';
import { TaskEntity } from '../../tasks/entities/task.entity';
import { Role } from '../../common/enums/role.enum';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'enum', enum: Role, default: Role.User })
  role: Role;

  @OneToMany(() => ProductEntity, product => product.user)
  products: ProductEntity[];

  @OneToMany(() => TaskEntity, task => task.user)
  tasks: TaskEntity[];
}