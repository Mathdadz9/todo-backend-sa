import { Repository } from 'typeorm';
import { TaskEntity } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UserEntity } from '../users/entities/user.entity';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';
interface FindAllOptions {
    page: number;
    limit: number;
    user?: UserEntity;
    admin?: boolean;
}
export declare class TasksService {
    private readonly taskRepository;
    constructor(taskRepository: Repository<TaskEntity>);
    create(createTaskDto: CreateTaskDto, userId: number): Promise<TaskEntity>;
    findAll(options: FindAllOptions): Promise<PaginationResponseDto<TaskEntity>>;
    findOne(id: number, userId: number, isAdmin?: boolean): Promise<TaskEntity>;
    update(id: number, updateTaskDto: UpdateTaskDto, userId: number, isAdmin?: boolean): Promise<TaskEntity>;
    remove(id: number, userId: number, isAdmin?: boolean): Promise<void>;
    findAllAdmin(options: FindAllOptions): Promise<PaginationResponseDto<TaskEntity>>;
}
export {};
