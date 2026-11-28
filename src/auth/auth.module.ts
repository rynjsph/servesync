import { Module } from '@nestjs/common';

import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../users/user.entity';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [

    TypeOrmModule.forFeature([
      User
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET',

      signOptions: {
        expiresIn:
          process.env.JWT_EXPIRES_IN || '1d'
      }
    })

  ],

  controllers: [
    AuthController
  ],

  providers: [
    AuthService
  ],

  exports: [
    JwtModule
  ]
})
export class AuthModule {}