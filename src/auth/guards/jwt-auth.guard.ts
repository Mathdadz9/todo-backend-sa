import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Placeholder guard: in real app validate JWT here
    const req = context.switchToHttp().getRequest();
    // Mock user for local development
    req.user = { id: 1, email: 'test@example.com', role: 'user' };
    return true;
  }
}
