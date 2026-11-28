"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItemsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const order_item_entity_1 = require("./order-item.entity");
const order_entity_1 = require("../orders/order.entity");
const menu_item_entity_1 = require("../menu-items/menu-item.entity");
const order_items_controller_1 = require("./order-items.controller");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
let OrderItemsModule = class OrderItemsModule {
};
exports.OrderItemsModule = OrderItemsModule;
exports.OrderItemsModule = OrderItemsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                order_item_entity_1.OrderItem,
                order_entity_1.Order,
                menu_item_entity_1.MenuItem
            ]),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET ||
                    'DEV_ONLY_CHANGE_THIS_SECRET'
            })
        ],
        controllers: [
            order_items_controller_1.OrderItemsController
        ],
        providers: [
            jwt_auth_guard_1.JwtAuthGuard
        ]
    })
], OrderItemsModule);
//# sourceMappingURL=order-items.module.js.map