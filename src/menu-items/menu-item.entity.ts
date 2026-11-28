import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn
} from 'typeorm';

import { Category } from '../categories/category.entity';
import { OrderItem } from '../order-items/order-item.entity';

@Entity('MenuItems')
export class MenuItem {

  @PrimaryGeneratedColumn({
    name: 'MenuItemID'
  })
  MenuItemID: number;

  @Column({
    name: 'CategoryID'
  })
  CategoryID: number;

  @Column({
    name: 'ItemName',
    type: 'varchar',
    length: 120
  })
  ItemName: string;

  @Column({
    name: 'Description',
    type: 'varchar',
    length: 255,
    nullable: true
  })
  Description: string;

  @Column({
    name: 'Price',
    type: 'decimal',
    precision: 10,
    scale: 2
  })
  Price: string;

  @Column({
    name: 'IsAvailable',
    type: 'boolean',
    default: true
  })
  IsAvailable: boolean;

  @ManyToOne(
    () => Category,
    category => category.MenuItems,
    {
      onDelete: 'RESTRICT'
    }
  )
  @JoinColumn({
    name: 'CategoryID'
  })
  category: Category;

  @OneToMany(
    () => OrderItem,
    orderItem => orderItem.menuItem
  )
  OrderItems: OrderItem[];
}