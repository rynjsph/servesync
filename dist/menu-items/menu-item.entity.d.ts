import { Category } from '../categories/category.entity';
import { OrderItem } from '../order-items/order-item.entity';
export declare class MenuItem {
    MenuItemID: number;
    CategoryID: number;
    ItemName: string;
    Description: string;
    Price: string;
    IsAvailable: boolean;
    category: Category;
    OrderItems: OrderItem[];
}
