import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): any {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
