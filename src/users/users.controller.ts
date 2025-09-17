// src/users/users.controller.ts
import { Controller, Get } from '@nestjs/common';

@Controller('users')  // ← define a rota como /api/users
export class UsersController {
  @Get()
  findAll() {
    return { message: 'Lista de usuários' };
  }
}
