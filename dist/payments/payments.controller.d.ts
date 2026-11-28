import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { Order } from '../orders/order.entity';
export declare class PaymentsController {
    private payments;
    private orders;
    constructor(payments: Repository<Payment>, orders: Repository<Order>);
    all(req: any): Promise<Payment[]>;
    one(id: number, req: any): Promise<Payment>;
    create(body: any, req: any): Promise<Payment>;
    update(id: number, body: any): Promise<Payment>;
}
