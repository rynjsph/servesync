"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./users/user.entity");
const category_entity_1 = require("./categories/category.entity");
const menu_item_entity_1 = require("./menu-items/menu-item.entity");
const order_entity_1 = require("./orders/order.entity");
const order_item_entity_1 = require("./order-items/order-item.entity");
const payment_entity_1 = require("./payments/payment.entity");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const categories_module_1 = require("./categories/categories.module");
const menu_items_module_1 = require("./menu-items/menu-items.module");
const orders_module_1 = require("./orders/orders.module");
const order_items_module_1 = require("./order-items/order-items.module");
const payments_module_1 = require("./payments/payments.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST || 'localhost',
                port: Number(process.env.DB_PORT || 3306),
                username: process.env.DB_USERNAME || 'root',
                password: process.env.DB_PASSWORD || '',
                database: process.env.DB_DATABASE || 'servesync_db',
                entities: [
                    user_entity_1.User,
                    category_entity_1.Category,
                    menu_item_entity_1.MenuItem,
                    order_entity_1.Order,
                    order_item_entity_1.OrderItem,
                    payment_entity_1.Payment
                ],
                synchronize: false
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            categories_module_1.CategoriesModule,
            menu_items_module_1.MenuItemsModule,
            orders_module_1.OrdersModule,
            order_items_module_1.OrderItemsModule,
            payments_module_1.PaymentsModule
        ]
    })
], AppModule);
//# sourceMappingURL=app.module.js.map