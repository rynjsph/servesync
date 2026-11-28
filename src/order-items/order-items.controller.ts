import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseGuards,
  Req,
  ParseIntPipe,
  NotFoundException,
  ForbiddenException,
  BadRequestException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrderItem } from './order-item.entity';
import { Order } from '../orders/order.entity';
import { MenuItem } from '../menu-items/menu-item.entity';

import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Controller('orders/:orderId/order-items')
@UseGuards(JwtAuthGuard)
export class OrderItemsController {

  constructor(
    @InjectRepository(OrderItem)
    private lines: Repository<OrderItem>,

    @InjectRepository(Order)
    private orders: Repository<Order>,

    @InjectRepository(MenuItem)
    private menu: Repository<MenuItem>
  ) {}

  private async owned(
    id: number,
    req: any
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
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

    if (order.OrderStatus !== 'pending') {
      throw new ForbiddenException(
        'Only pending orders can be edited'
      );
    }

    return order;
  }

  // GET ITEMS INSIDE AN ORDER
  @Get()
  async list(
    @Param('orderId', ParseIntPipe) id: number,
    @Req() req: any
  ) {

    const order = await this.orders.findOne({
      where: {
        OrderID: id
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
      throw new ForbiddenException();
    }

    return this.lines.find({
      where: {
        OrderID: id
      }
    });
  }

  // ADD ITEM TO AN EXISTING PENDING ORDER
  @Post()
  async add(
    @Param('orderId', ParseIntPipe) id: number,
    @Body() body: any,
    @Req() req: any
  ) {

    const order = await this.owned(id, req);

    const item = await this.menu.findOne({
      where: {
        MenuItemID: Number(body.menuItemId),
        IsAvailable: true
      }
    });

    if (!item) {
      throw new NotFoundException(
        'Menu item not found'
      );
    }

    const quantity = Number(body.quantity);

    if (
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      throw new BadRequestException(
        'Quantity must be positive'
      );
    }

    const subtotal =
      Number(item.Price) * quantity;

    const line = await this.lines.save(
      this.lines.create({
        OrderID: id,
        MenuItemID: item.MenuItemID,
        Quantity: quantity,
        UnitPrice: String(item.Price),
        Subtotal: subtotal.toFixed(2)
      })
    );

    const all = await this.lines.find({
      where: {
        OrderID: id
      }
    });

    order.TotalAmount = all
      .reduce(
        (sum, row) => sum + Number(row.Subtotal),
        0
      )
      .toFixed(2);

    await this.orders.save(order);

    return line;
  }
}