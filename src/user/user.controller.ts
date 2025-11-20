import { Controller, Get, Query } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get()
    getUser(@Query('age') age: number, @Query('name') name: string): string {
        return `My name is: ${name}, I am: ${age} years old.`;
    }
}
