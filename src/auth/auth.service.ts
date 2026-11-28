import {
  ConflictException,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../users/user.entity';

import {
  RegisterDto,
  LoginDto
} from './auth.dto';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private users: Repository<User>,

    private jwt: JwtService
  ) {}

  async register(dto: RegisterDto) {

    const existing = await this.users.findOne({
      where: {
        Email: dto.Email
      }
    });

    if (existing) {
      throw new ConflictException(
        'Email already registered'
      );
    }

    const passwordHash = await bcrypt.hash(
      dto.Password,
      10
    );

    const user = this.users.create({
      FullName: dto.FullName,
      Email: dto.Email,
      PasswordHash: passwordHash,
      Role: 'customer'
    });

    const saved = await this.users.save(user);

    return {
      message: 'Registration successful',

      user: {
        userId: saved.UserID,
        fullName: saved.FullName,
        email: saved.Email,
        role: saved.Role,
        createdAt: saved.CreatedAt
      }
    };
  }

  async login(dto: LoginDto) {

    const user = await this.users
      .createQueryBuilder('user')
      .addSelect('user.PasswordHash')
      .where('user.Email = :email', {
        email: dto.Email
      })
      .getOne();

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password'
      );
    }

    const passwordValid = await bcrypt.compare(
      dto.Password,
      user.PasswordHash
    );

    if (!passwordValid) {
      throw new UnauthorizedException(
        'Invalid email or password'
      );
    }

    const payload = {
      sub: user.UserID,
      email: user.Email,
      role: user.Role
    };

    const accessToken = this.jwt.sign(payload);

    return {
      message: 'Login successful',
      accessToken,

      user: {
        userId: user.UserID,
        fullName: user.FullName,
        email: user.Email,
        role: user.Role
      }
    };
  }
}