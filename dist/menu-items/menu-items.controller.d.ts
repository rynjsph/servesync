import { Repository } from 'typeorm';
import { MenuItem } from './menu-item.entity';
import { Category } from '../categories/category.entity';
export declare class MenuItemsController {
    private items;
    private categories;
    constructor(items: Repository<MenuItem>, categories: Repository<Category>);
    findAll(categoryId?: string, available?: string): Promise<MenuItem[]>;
    findOne(id: number): Promise<MenuItem>;
    create(body: any): Promise<MenuItem>;
    replace(id: number, body: any): Promise<MenuItem>;
    update(id: number, body: any): Promise<MenuItem>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
