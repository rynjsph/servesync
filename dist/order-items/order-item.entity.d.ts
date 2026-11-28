import { Order } from '../orders/order.entity';
import { MenuItem } from '../menu-items/menu-item.entity';
export declare class OrderItem {
    OrderItemID: number;
    OrderID: number;
    MenuItemID: number;
    Quantity: number;
    UnitPrice: string;
    Subtotal: string;
    order: Order;
    menuItem: MenuItem;
}
