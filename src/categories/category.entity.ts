import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany
} from 'typeorm';

import { MenuItem } from '../menu-items/menu-item.entity';

@Entity('Categories')
export class Category {

  @PrimaryGeneratedColumn({
    name: 'CategoryID'
  })
  CategoryID: number;

  @Column({
    name: 'CategoryName',
    type: 'varchar',
    length: 80,
    unique: true
  })
  CategoryName: string;

  @Column({
    name: 'Description',
    type: 'varchar',
    length: 255,
    nullable: true
  })
  Description: string;

  @OneToMany(
    () => MenuItem,
    item => item.category
  )
  MenuItems: MenuItem[];
}