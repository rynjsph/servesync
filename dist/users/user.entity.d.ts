import { Order } from '../orders/order.entity';
export declare class User {
    UserID: number;
    FullName: string;
    Email: string;
    PasswordHash: string;
    Role: 'customer' | 'admin';
    CreatedAt: Date;
    Orders: Order[];
}
