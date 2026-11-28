import { Repository } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { Order } from '../orders/order.entity';
import { MenuItem } from '../menu-items/menu-item.entity';
export declare class OrderItemsController {
    private lines;
    private orders;
    private menu;
    constructor(lines: Repository<OrderItem>, orders: Repository<Order>, menu: Repository<MenuItem>);
    private owned;
    list(id: number, req: any): Promise<OrderItem[]>;
    add(id: number, body: any, req: any): Promise<OrderItem>;
}
