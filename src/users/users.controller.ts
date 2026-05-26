import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,

} from '@nestjs/common';
import path from 'node:path';
import { rethrow } from '@nestjs/core/helpers/rethrow';
import {ApiOperation, ApiQuery} from '@nestjs/swagger';

interface User {
  username: string;
  id: number;
  isAdmin: boolean;
  isActive: boolean;
}

let users: User[] = [
  { username: 'Jamr', id: 1, isAdmin: true, isActive: true },
  { username: 'Michael', id: 2, isAdmin: false, isActive: true },
  { username: 'John', id: 3, isAdmin: false, isActive: false },
];
@Controller('users')
export class UsersController {
  @Get()
  findAll(): User[] {
    return users;
  }
  @Get('stats')
  getStats(): {
    totalUsers: number;
    adminUsers: number;
    activeUsers: number;
  } {
    return {
      totalUsers: users.length,
      adminUsers: users.filter((user) => user.isAdmin).length,
      activeUsers: users.filter((user) => user.isActive).length,
    };
  }

  @Get(':id')
  @ApiOperation({
      summary: 'Get a user by ID',
      })
  findOne(@Param('id') id: string): User | undefined {
    return users.find((user) => user.id === Number(id));
  }

  @Post()
  @ApiOperation({
      summary: 'Create a new user',
      })
  createUser(@Body() body: User) {
    const newUser: User = {
      id: users.length + 1,
      username: body.username,
      isAdmin: body.isAdmin || false,
      isActive: body.isActive || false,
    };
    users.push(newUser);
    return newUser;
  }
  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body() body: any,
  ): User | { message: string } {
    const index = users.findIndex((user) => user.id === Number(id));

    if (index === -1) {
      return { message: 'User not found' };
    }

    users[index] = {
      id: users[index].id,
      username: body.username ?? null,
      isAdmin: body.isAdmin ?? null,
      isActive: body.isActive ?? null,
    };

    return users[index];
  }

  @Patch(':id/is-active')
  updateisActive(
    @Param('id') id: string,
    @Body() body: any,
  ): User | { message: string } {
    const user = users.find((user) => user.id === Number(id));

    if (!user) {
      return { message: 'User not found' };
    }

    user.isActive = body.isActive ?? null;
    return user;
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): { deletedId: number } {
    const numberId = Number(id);
    users = users.filter((user) => user.id !== numberId);
    return { deletedId: numberId };
  }
}
