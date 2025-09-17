import { UserEntity } from '../../users/entities/user.entity';
export declare class TaskEntity {
    id: number;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
    user: UserEntity;
}
