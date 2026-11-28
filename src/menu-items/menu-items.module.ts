import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { MenuItem } from './menu-item.entity';
import { Category } from '../categories/category.entity';

import { MenuItemsController } from './menu-items.controller';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';

@Module({

  imports: [
    TypeOrmModule.forFeature([
      MenuItem,
      Category
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET'
    })
  ],

  controllers: [
    MenuItemsController
  ],

  providers: [
    JwtAuthGuard,
    RolesGuard
  ]

})
export class MenuItemsModule {}