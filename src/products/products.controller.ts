// src/products/products.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  Query,
  ForbiddenException 
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { Role } from '../common/enums/role.enum';

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(
    @Body() createProductDto: CreateProductDto, 
    @GetUser() user: UserEntity
  ) {
    return this.productsService.create(createProductDto, user.id);
  }

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.productsService.findAll({
      page: Math.max(1, parseInt(page as any)),
      limit: Math.max(1, Math.min(100, parseInt(limit as any))),
      user: isAdmin ? undefined : user,
      admin: isAdmin
    });
  }

  @Get('admin/all')
  async findAllAdmin(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @GetUser() user: UserEntity
  ) {
    if (user.role !== Role.Admin) {
      throw new ForbiddenException('Acesso restrito a administradores');
    }

    return this.productsService.findAllAdmin({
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
    return this.productsService.findOne(+id, user.id, isAdmin);
  }

  @Patch(':id')
  update(
    @Param('id') id: string, 
    @Body() updateProductDto: UpdateProductDto,
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.productsService.update(+id, updateProductDto, user.id, isAdmin);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @GetUser() user: UserEntity
  ) {
    const isAdmin = user.role === Role.Admin;
    return this.productsService.remove(+id, user.id, isAdmin);
  }
}