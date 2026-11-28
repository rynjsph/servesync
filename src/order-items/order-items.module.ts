import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { OrderItem } from './order-item.entity';
import { Order } from '../orders/order.entity';
import { MenuItem } from '../menu-items/menu-item.entity';

import { OrderItemsController } from './order-items.controller';

import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Module({

  imports: [
    TypeOrmModule.forFeature([
      OrderItem,
      Order,
      MenuItem
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET'
    })
  ],

  controllers: [
    OrderItemsController
  ],

  providers: [
    JwtAuthGuard
  ]

})
export class OrderItemsModule {}