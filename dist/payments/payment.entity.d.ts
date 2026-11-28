import { Order } from '../orders/order.entity';
export declare class Payment {
    PaymentID: number;
    OrderID: number;
    PaymentMethod: string;
    PaymentStatus: string;
    Amount: string;
    PaidAt: Date | null;
    order: Order;
}
