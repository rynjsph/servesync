import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users/user.entity';
import { Category } from './categories/category.entity';
import { MenuItem } from './menu-items/menu-item.entity';
import { Order } from './orders/order.entity';
import { OrderItem } from './order-items/order-item.entity';
import { Payment } from './payments/payment.entity';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CategoriesModule } from './categories/categories.module';
import { MenuItemsModule } from './menu-items/menu-items.module';
import { OrdersModule } from './orders/orders.module';
import { OrderItemsModule } from './order-items/order-items.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'servesync_db',

      entities: [
        User,
        Category,
        MenuItem,
        Order,
        OrderItem,
        Payment
      ],

      synchronize: false
    }),

    AuthModule,
    UsersModule,
    CategoriesModule,
    MenuItemsModule,
    OrdersModule,
    OrderItemsModule,
    PaymentsModule
  ]
})
export class AppModule {}