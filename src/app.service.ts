import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(){
    return { title: 'NestJS EJS Example', message: 'Hello from Nest!' };
  }
  createHello(): string {
    return 'Hello World Created!';
  }
}
