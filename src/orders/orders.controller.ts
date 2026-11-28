
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  ParseIntPipe,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Query
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './order.entity';
import { OrderItem } from '../order-items/order-item.entity';
import { MenuItem } from '../menu-items/menu-item.entity';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('orders')
export class OrdersController {

  constructor(
    @InjectRepository(Order)
    private orders: Repository<Order>,

    @InjectRepository(OrderItem)
    private lines: Repository<OrderItem>,

    @InjectRepository(MenuItem)
    private menu: Repository<MenuItem>
  ) {}

  // CREATE ORDER - CUSTOMER WITHOUT BEARER TOKEN
  @Post()
  async create(@Body() body: any) {

    const userId = Number(body.UserID);

    if (!Number.isInteger(userId) || userId <= 0) {
      throw new BadRequestException('Valid UserID is required');
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      throw new BadRequestException(
        'At least one order item is required'
      );
    }

    const order = this.orders.create({
      UserID: userId,
      OrderStatus: 'pending',
      TotalAmount: '0'
    });

    const saved = await this.orders.save(order);

    let total = 0;

    for (const row of body.items) {

      const menuItemId = Number(row.menuItemId);
      const quantity = Number(row.quantity);

      if (!Number.isInteger(menuItemId) || menuItemId <= 0) {
        throw new BadRequestException('Invalid menuItemId');
      }

      if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new BadRequestException(
          'Quantity must be a positive integer'
        );
      }

      const item = await this.menu.findOne({
        where: {
          MenuItemID: menuItemId,
          IsAvailable: true
        }
      });

      if (!item) {
        throw new NotFoundException(
          `Available menu item ${menuItemId} not found`
        );
      }

      const price = Number(item.Price);
      const subtotal = price * quantity;

      total += subtotal;

      await this.lines.save(
        this.lines.create({
          OrderID: saved.OrderID,
          MenuItemID: item.MenuItemID,
          Quantity: quantity,
          UnitPrice: price.toFixed(2),
          Subtotal: subtotal.toFixed(2)
        })
      );
    }

    saved.TotalAmount = total.toFixed(2);

    await this.orders.save(saved);

    return this.orders.findOne({
      where: {
        OrderID: saved.OrderID
      },
      relations: {
        OrderItems: true
      }
    });
  }

  // GET ALL ORDERS - ADMIN ONLY
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async all(@Query('status') status?: string) {

    const where: any = {};

    if (status) {
      where.OrderStatus = status;
    }

    return this.orders.find({
      where,
      relations: {
        OrderItems: true
      },
      order: {
        OrderDate: 'DESC'
      }
    });
  }

  // GET CUSTOMER'S OWN ORDERS - WITHOUT BEARER TOKEN
  @Get('my')
  async mine(
    @Query('userId', ParseIntPipe) userId: number
  ) {

    return this.orders.find({
      where: {
        UserID: userId
      },
      relations: {
        OrderItems: true
      },
      order: {
        OrderDate: 'DESC'
      }
    });
  }

  // GET ORDER SUMMARY - ADMIN ONLY
  @Get('summary')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async summary() {

    const all = await this.orders.find();

    return {
      totalOrders: all.length,

      pendingOrders: all.filter(
        x => x.OrderStatus === 'pending'
      ).length,

      completedOrders: all.filter(
        x => x.OrderStatus === 'completed'
      ).length
    };
  }

  // GET SPECIFIC ORDER - ADMIN ONLY
  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async one(
    @Param('id', ParseIntPipe) id: number
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
      },
      relations: {
        OrderItems: true,
        payment: true
      }
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  // UPDATE ORDER STATUS - ADMIN ONLY
  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async status(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
      }
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const allowed = [
      'pending',
      'preparing',
      'ready',
      'completed',
      'cancelled'
    ];

    if (!allowed.includes(body.OrderStatus)) {
      throw new BadRequestException('Invalid order status');
    }

    order.OrderStatus = body.OrderStatus;

    return this.orders.save(order);
  }

  // UPDATE OR CANCEL ORDER - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
      }
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const allowed = [
      'pending',
      'preparing',
      'ready',
      'completed',
      'cancelled'
    ];

    if (
      body.OrderStatus &&
      !allowed.includes(body.OrderStatus)
    ) {
      throw new BadRequestException('Invalid order status');
    }

    if (body.OrderStatus) {
      order.OrderStatus = body.OrderStatus;
    }

    return this.orders.save(order);
  }

  // DELETE ORDER - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async remove(
    @Param('id', ParseIntPipe) id: number
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
      }
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    await this.orders.remove(order);

    return {
      message: 'Order deleted'
    };
  }
}
