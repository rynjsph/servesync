import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Category } from './category.entity';
import { CategoriesController } from './categories.controller';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';

@Module({

  imports: [
    TypeOrmModule.forFeature([
      Category
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET'
    })
  ],

  controllers: [
    CategoriesController
  ],

  providers: [
    JwtAuthGuard,
    RolesGuard
  ]

})
export class CategoriesModule {}