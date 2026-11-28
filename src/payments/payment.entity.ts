import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn
} from 'typeorm';

import { Order } from '../orders/order.entity';

@Entity('Payments')
export class Payment {

  @PrimaryGeneratedColumn({
    name: 'PaymentID'
  })
  PaymentID: number;

  @Column({
    name: 'OrderID',
    unique: true
  })
  OrderID: number;

  @Column({
    name: 'PaymentMethod',
    type: 'enum',
    enum: [
      'cash',
      'card',
      'e-wallet'
    ]
  })
  PaymentMethod: string;

  @Column({
    name: 'PaymentStatus',
    type: 'enum',
    enum: [
      'pending',
      'paid',
      'failed',
      'refunded'
    ],
    default: 'pending'
  })
  PaymentStatus: string;

  @Column({
    name: 'Amount',
    type: 'decimal',
    precision: 10,
    scale: 2
  })
  Amount: string;

  @Column({
    name: 'PaidAt',
    type: 'datetime',
    nullable: true
  })
  PaidAt: Date | null;

  @OneToOne(
    () => Order,
    order => order.payment,
    {
      onDelete: 'CASCADE'
    }
  )
  @JoinColumn({
    name: 'OrderID'
  })
  order: Order;
}