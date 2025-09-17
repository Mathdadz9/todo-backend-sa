// src/products/products.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UserEntity } from '../users/entities/user.entity';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';

interface FindAllOptions {
  page: number;
  limit: number;
  user?: UserEntity;
  admin?: boolean;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async create(createProductDto: CreateProductDto, userId: number): Promise<ProductEntity> {
    const newProduct = this.productRepository.create({
      ...createProductDto,
      user: { id: userId }
    });
    return await this.productRepository.save(newProduct);
  }

  async findAll(options: FindAllOptions): Promise<PaginationResponseDto<ProductEntity>> {
    const { page, limit, user, admin } = options;
    const skip = (page - 1) * limit;

    let whereCondition = {};
    if (!admin && user) {
      whereCondition = { user: { id: user.id } };
    }

    const [data, total] = await this.productRepository.findAndCount({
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

  async findOne(id: number, userId: number, isAdmin: boolean = false): Promise<ProductEntity> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!product) {
      throw new NotFoundException(`Produto com ID #${id} não encontrado.`);
    }

    if (!isAdmin && product.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para acessar este produto');
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto, userId: number, isAdmin: boolean = false): Promise<ProductEntity> {
    const product = await this.findOne(id, userId, isAdmin);

    if (!isAdmin && product.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para editar este produto');
    }

    const updatedProduct = this.productRepository.merge(product, updateProductDto);
    return await this.productRepository.save(updatedProduct);
  }

  async remove(id: number, userId: number, isAdmin: boolean = false): Promise<void> {
    const product = await this.findOne(id, userId, isAdmin);

    if (!isAdmin && product.user.id !== userId) {
      throw new ForbiddenException('Você não tem permissão para deletar este produto');
    }

    await this.productRepository.remove(product);
  }

  async findAllAdmin(options: FindAllOptions): Promise<PaginationResponseDto<ProductEntity>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await this.productRepository.findAndCount({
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