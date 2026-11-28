import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn
} from 'typeorm';

import { Order } from '../orders/order.entity';
import { MenuItem } from '../menu-items/menu-item.entity';

@Entity('OrderItems')
export class OrderItem {

  @PrimaryGeneratedColumn({
    name: 'OrderItemID'
  })
  OrderItemID: number;

  @Column({
    name: 'OrderID'
  })
  OrderID: number;

  @Column({
    name: 'MenuItemID'
  })
  MenuItemID: number;

  @Column({
    name: 'Quantity',
    type: 'int'
  })
  Quantity: number;

  @Column({
    name: 'UnitPrice',
    type: 'decimal',
    precision: 10,
    scale: 2
  })
  UnitPrice: string;

  @Column({
    name: 'Subtotal',
    type: 'decimal',
    precision: 10,
    scale: 2
  })
  Subtotal: string;

  @ManyToOne(
    () => Order,
    order => order.OrderItems,
    {
      onDelete: 'CASCADE'
    }
  )
  @JoinColumn({
    name: 'OrderID'
  })
  order: Order;

  @ManyToOne(
    () => MenuItem,
    item => item.OrderItems,
    {
      onDelete: 'RESTRICT'
    }
  )
  @JoinColumn({
    name: 'MenuItemID'
  })
  menuItem: MenuItem;
}