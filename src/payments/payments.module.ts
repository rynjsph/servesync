import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Payment } from './payment.entity';
import { Order } from '../orders/order.entity';

import { PaymentsController } from './payments.controller';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';

@Module({

  imports: [
    TypeOrmModule.forFeature([
      Payment,
      Order
    ]),

    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        'DEV_ONLY_CHANGE_THIS_SECRET'
    })
  ],

  controllers: [
    PaymentsController
  ],

  providers: [
    JwtAuthGuard,
    RolesGuard
  ]

})
export class PaymentsModule {}
