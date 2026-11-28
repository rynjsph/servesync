import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from '../order-items/order-item.entity';
import { MenuItem } from '../menu-items/menu-item.entity';
export declare class OrdersController {
    private orders;
    private lines;
    private menu;
    constructor(orders: Repository<Order>, lines: Repository<OrderItem>, menu: Repository<MenuItem>);
    create(body: any): Promise<Order>;
    all(status?: string): Promise<Order[]>;
    mine(userId: number): Promise<Order[]>;
    summary(): Promise<{
        totalOrders: number;
        pendingOrders: number;
        completedOrders: number;
    }>;
    one(id: number): Promise<Order>;
    status(id: number, body: any): Promise<Order>;
    update(id: number, body: any): Promise<Order>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
