import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Order } from './order.entity';
import { OrderItem } from '../order-items/order-item.entity';
import { MenuItem } from '../menu-items/menu-item.entity';

import { OrdersController } from './orders.controller';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';

@Module({

  imports: [
    TypeOrmModule.forFeature([
      Order,
      OrderItem,
      MenuItem
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET'
    })
  ],

  controllers: [
    OrdersController
  ],

  providers: [
    JwtAuthGuard,
    RolesGuard
  ]

})
export class OrdersModule {}