// src/tasks/tasks.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  Request, 
  Query,
  ForbiddenException 
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { Role } from '../common/enums/role.enum';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(
    @Body() createTaskDto: CreateTaskDto, 
    @GetUser() user: UserEntity
  ) {
    return this.tasksService.create(createTaskDto, user.id);
  }

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @GetUser() user: UserEntity
  ) {
    return this.tasksService.findAll({
      page: Math.max(1, parseInt(page as any)),
      limit: Math.max(1, Math.min(100, parseInt(limit as any))),
      user
    });
  }

  @Get('admin/all')
  async findAllAdmin(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @GetUser() user: UserEntity
  ) {
    // Somente admin pode acessar esta rota
    if (user.role !== Role.Admin) {
      throw new ForbiddenException('Acesso restrito a administradores');
    }

    return this.tasksService.findAllAdmin({
      page: Math.max(1, parseInt(page as any)),
      limit: Math.max(1, Math.min(100, parseInt(limit as any))),
    });
  }

  @Get(':id')
  findOne(
    @Param('id') id: string, 
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.tasksService.findOne(+id, user.id, isAdmin);
  }

  @Patch(':id')
  update(
    @Param('id') id: string, 
    @Body() updateTaskDto: UpdateTaskDto,
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.tasksService.update(+id, updateTaskDto, user.id, isAdmin);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.tasksService.remove(+id, user.id, isAdmin);
  }
}