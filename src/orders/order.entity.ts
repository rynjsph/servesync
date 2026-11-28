import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  OneToOne,
  CreateDateColumn
} from 'typeorm';

import { User } from '../users/user.entity';
import { OrderItem } from '../order-items/order-item.entity';
import { Payment } from '../payments/payment.entity';

@Entity('Orders')
export class Order {

  @PrimaryGeneratedColumn({
    name: 'OrderID'
  })
  OrderID: number;

  @Column({
    name: 'UserID'
  })
  UserID: number;

  @CreateDateColumn({
    name: 'OrderDate',
    type: 'datetime'
  })
  OrderDate: Date;

  @Column({
    name: 'OrderStatus',
    type: 'enum',
    enum: [
      'pending',
      'preparing',
      'ready',
      'completed',
      'cancelled'
    ],
    default: 'pending'
  })
  OrderStatus: string;

  @Column({
    name: 'TotalAmount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0
  })
  TotalAmount: string;

  @ManyToOne(
    () => User,
    user => user.Orders,
    {
      onDelete: 'RESTRICT'
    }
  )
  @JoinColumn({
    name: 'UserID'
  })
  user: User;

  @OneToMany(
    () => OrderItem,
    line => line.order,
    {
      cascade: true
    }
  )
  OrderItems: OrderItem[];

  @OneToOne(
    () => Payment,
    payment => payment.order
  )
  payment: Payment;
}