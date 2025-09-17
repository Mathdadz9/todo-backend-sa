// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
   // src/app.module.ts
TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost', 
  port: 3306,
  username: 'root',
  password: '1234', 
  database: 'todo',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: false,
}),
    ProductsModule,
    UsersModule,
    AuthModule,
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}