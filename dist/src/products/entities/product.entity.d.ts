import { UserEntity } from '../../users/entities/user.entity';
export declare class ProductEntity {
    id: number;
    name: string;
    price: number;
    description: string;
    createdAt: Date;
    user: UserEntity;
}
