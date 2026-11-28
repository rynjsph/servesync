import {
  Controller,
  Get,
  UseGuards,
  Req,
  NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {

  constructor(
    @InjectRepository(User)
    private repo: Repository<User>
  ) {}

  @Get('profile')
  async profile(@Req() req: any) {

    const user = await this.repo.findOne({
      where: {
        UserID: req.user.sub
      }
    });

    if (!user) {
      throw new NotFoundException(
        'User not found'
      );
    }

    return {
      userId: user.UserID,
      fullName: user.FullName,
      email: user.Email,
      role: user.Role,
      createdAt: user.CreatedAt
    };
  }
}