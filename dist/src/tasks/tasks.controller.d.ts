import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UserEntity } from '../users/entities/user.entity';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto, user: UserEntity): Promise<import("./entities/task.entity").TaskEntity>;
    findAll(page: number, limit: number, user: UserEntity): Promise<import("../common/dto/pagination-response.dto").PaginationResponseDto<import("./entities/task.entity").TaskEntity>>;
    findAllAdmin(page: number, limit: number, user: UserEntity): Promise<import("../common/dto/pagination-response.dto").PaginationResponseDto<import("./entities/task.entity").TaskEntity>>;
    findOne(id: string, user: UserEntity): Promise<import("./entities/task.entity").TaskEntity>;
    update(id: string, updateTaskDto: UpdateTaskDto, user: UserEntity): Promise<import("./entities/task.entity").TaskEntity>;
    remove(id: string, user: UserEntity): Promise<void>;
}
