import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  @Get()
  getUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    console.log('query limit', typeof limit, limit);
    console.log('query page', typeof page, page);
    const usersService = new UsersService();

    return usersService.getAllUsers();
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    console.log('param id', typeof id);
    const usersService = new UsersService();
    return usersService.getUserById(id);
  }

  @Post()
  createUser() {
    const user = {
      id: 7,
      name: 'Bowser',
      age: 35,
      gender: 'male',
      isActive: true,
    };
    const usersService = new UsersService();
    usersService.createUser(user);
    return 'A new user has been successfully created';
  }

  updateUser() {
    return 'The user has been successfully updated';
  }
}
