import { User } from '../users/user.entity';
import { OrderItem } from '../order-items/order-item.entity';
import { Payment } from '../payments/payment.entity';
export declare class Order {
    OrderID: number;
    UserID: number;
    OrderDate: Date;
    OrderStatus: string;
    TotalAmount: string;
    user: User;
    OrderItems: OrderItem[];
    payment: Payment;
}
