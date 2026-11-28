import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany
} from 'typeorm';

import { Order } from '../orders/order.entity';

@Entity('Users')
export class User {

  @PrimaryGeneratedColumn({
    name: 'UserID'
  })
  UserID: number;

  @Column({
    name: 'FullName',
    type: 'varchar',
    length: 100
  })
  FullName: string;

  @Column({
    name: 'Email',
    type: 'varchar',
    length: 150,
    unique: true
  })
  Email: string;

  @Column({
    name: 'PasswordHash',
    type: 'varchar',
    length: 255,
    select: false
  })
  PasswordHash: string;

  @Column({
    name: 'Role',
    type: 'enum',
    enum: ['customer', 'admin'],
    default: 'customer'
  })
  Role: 'customer' | 'admin';

  @CreateDateColumn({
    name: 'CreatedAt',
    type: 'datetime'
  })
  CreatedAt: Date;

  @OneToMany(
    () => Order,
    order => order.user
  )
  Orders: Order[];
}