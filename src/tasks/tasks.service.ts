// src/tasks/tasks.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepository: Repository<TaskEntity>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: number): Promise<TaskEntity> {
    const newTask = this.taskRepository.create({
      ...createTaskDto,
      user: { id: userId }
    });
    return await this.taskRepository.save(newTask);
  }

  async findAll(options: FindAllOptions): Promise<PaginationResponseDto<TaskEntity>> {
    const { page, limit, user, admin } = options;
    const skip = (page - 1) * limit;

    let whereCondition = {};
    if (!admin && user) {
      whereCondition = { user: { id: user.id } };
    }

    const [data, total] = await this.taskRepository.findAndCount({
      where: whereCondition,
      skip,
      take: limit,
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findOne(id: number, userId: number, isAdmin: boolean = false): Promise<TaskEntity> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException(`Task com ID #${id} não encontrada.`);
    }

    // Admin pode acessar qualquer tarefa, usuário normal só as próprias
    if (!isAdmin && task.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para acessar esta tarefa');
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, userId: number, isAdmin: boolean = false): Promise<TaskEntity> {
    const task = await this.findOne(id, userId, isAdmin);

    // Verifica se usuário normal está tentando editar tarefa de outro
    if (!isAdmin && task.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para editar esta tarefa');
    }

    const updatedTask = this.taskRepository.merge(task, updateTaskDto);
    return await this.taskRepository.save(updatedTask);
  }

  async remove(id: number, userId: number, isAdmin: boolean = false): Promise<void> {
    const task = await this.findOne(id, userId, isAdmin);

    // Verifica se usuário normal está tentando deletar tarefa de outro
    if (!isAdmin && task.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para deletar esta tarefa');
    }

    await this.taskRepository.remove(task);
  }

  // Método especial para admin ver todas as tarefas
  async findAllAdmin(options: FindAllOptions): Promise<PaginationResponseDto<TaskEntity>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await this.taskRepository.findAndCount({
      skip,
      take: limit,
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }
}