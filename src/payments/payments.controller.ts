import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Req,
  ParseIntPipe,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  BadRequestException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Payment } from './payment.entity';
import { Order } from '../orders/order.entity';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentsController {

  constructor(
    @InjectRepository(Payment)
    private payments: Repository<Payment>,

    @InjectRepository(Order)
    private orders: Repository<Order>
  ) {}

  // GET PAYMENTS
  @Get()
  async all(@Req() req: any) {

    if (req.user.role === 'admin') {
      return this.payments.find();
    }

    const own = await this.orders.find({
      where: {
        UserID: req.user.sub
      }
    });

    const ids = own.map(
      order => order.OrderID
    );

    return ids.length
      ? this.payments.find({
          where: ids.map(
            OrderID => ({ OrderID })
          )
        })
      : [];
  }

  // GET ONE PAYMENT
  @Get(':id')
  async one(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any
  ) {

    const payment = await this.payments.findOne({
      where: {
        PaymentID: id
      }
    });

    if (!payment) {
      throw new NotFoundException(
        'Payment not found'
      );
    }

    const order = await this.orders.findOne({
      where: {
        OrderID: payment.OrderID
      }
    });

    if (
      req.user.role !== 'admin' &&
      order?.UserID !== req.user.sub
    ) {
      throw new ForbiddenException(
        'Not your payment'
      );
    }

    return payment;
  }

  // CREATE PAYMENT
  @Post()
  @Roles('customer', 'admin')
  async create(
    @Body() body: any,
    @Req() req: any
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: Number(body.OrderID)
      }
    });

    if (!order) {
      throw new NotFoundException(
        'Order not found'
      );
    }

    if (
      req.user.role !== 'admin' &&
      order.UserID !== req.user.sub
    ) {
      throw new ForbiddenException(
        'Not your order'
      );
    }

    const amount = Number(body.Amount);

    if (
      amount < 0 ||
      !Number.isFinite(amount)
    ) {
      throw new BadRequestException(
        'Invalid payment amount'
      );
    }

    if (
      amount !== Number(order.TotalAmount)
    ) {
      throw new BadRequestException(
        'Payment amount must match order total'
      );
    }

    const existing = await this.payments.findOne({
      where: {
        OrderID: order.OrderID
      }
    });

    if (existing) {
      throw new ConflictException(
        'Payment already exists for this order'
      );
    }

    const payment = this.payments.create({
      OrderID: order.OrderID,
      PaymentMethod: body.PaymentMethod,
      PaymentStatus: 'pending',
      Amount: amount.toFixed(2),
      PaidAt: null
    });

    return this.payments.save(payment);
  }

  // UPDATE PAYMENT STATUS - ADMIN ONLY
  @Patch(':id')
  @Roles('admin')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const payment = await this.payments.findOne({
      where: {
        PaymentID: id
      }
    });

    if (!payment) {
      throw new NotFoundException(
        'Payment not found'
      );
    }

    const allowed = [
      'pending',
      'paid',
      'failed',
      'refunded'
    ];

    if (!allowed.includes(body.PaymentStatus)) {
      throw new BadRequestException(
        'Invalid payment status'
      );
    }

    payment.PaymentStatus = body.PaymentStatus;

    if (body.PaymentStatus === 'paid') {
      payment.PaidAt = body.PaidAt
        ? new Date(body.PaidAt)
        : new Date();
    }

    return this.payments.save(payment);
  }
}