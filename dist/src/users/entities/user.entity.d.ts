import { ProductEntity } from '../../products/entities/product.entity';
import { TaskEntity } from '../../tasks/entities/task.entity';
import { Role } from '../../common/enums/role.enum';
export declare class UserEntity {
    id: number;
    email: string;
    password: string;
    role: Role;
    products: ProductEntity[];
    tasks: TaskEntity[];
}
