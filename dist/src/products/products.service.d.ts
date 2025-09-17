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
export declare class ProductsService {
    private readonly productRepository;
    constructor(productRepository: Repository<ProductEntity>);
    create(createProductDto: CreateProductDto, userId: number): Promise<ProductEntity>;
    findAll(options: FindAllOptions): Promise<PaginationResponseDto<ProductEntity>>;
    findOne(id: number, userId: number, isAdmin?: boolean): Promise<ProductEntity>;
    update(id: number, updateProductDto: UpdateProductDto, userId: number, isAdmin?: boolean): Promise<ProductEntity>;
    remove(id: number, userId: number, isAdmin?: boolean): Promise<void>;
    findAllAdmin(options: FindAllOptions): Promise<PaginationResponseDto<ProductEntity>>;
}
export {};
