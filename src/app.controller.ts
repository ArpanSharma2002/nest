import { Controller, Get, Post, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('custom')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  @Render('index')
  getHello() {
    return this.appService.getHello();
  }

  @Post()
  createHello(): string {
    return this.appService.createHello();
  }
}
