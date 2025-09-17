import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UserEntity } from '../users/entities/user.entity';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(createProductDto: CreateProductDto, user: UserEntity): Promise<import("./entities/product.entity").ProductEntity>;
    findAll(page: number, limit: number, user: UserEntity): Promise<import("../common/dto/pagination-response.dto").PaginationResponseDto<import("./entities/product.entity").ProductEntity>>;
    findAllAdmin(page: number, limit: number, user: UserEntity): Promise<import("../common/dto/pagination-response.dto").PaginationResponseDto<import("./entities/product.entity").ProductEntity>>;
    findOne(id: string, user: UserEntity): Promise<import("./entities/product.entity").ProductEntity>;
    update(id: string, updateProductDto: UpdateProductDto, user: UserEntity): Promise<import("./entities/product.entity").ProductEntity>;
    remove(id: string, user: UserEntity): Promise<void>;
}
