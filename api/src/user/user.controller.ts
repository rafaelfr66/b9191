import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { userDto } from './User.dto';

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService){}

    @Get()
    findAll(){
        return this.userService.findAll();
    }

    @Post()
    create(@Body() user: userDto){
        return this.userService.create(user);
    }

    @Delete(':id')
    async delete(@Param('id') id: number){
        return this.userService.delete(id);
    }
}
