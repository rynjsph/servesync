"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const order_entity_1 = require("./order.entity");
const order_item_entity_1 = require("../order-items/order-item.entity");
const menu_item_entity_1 = require("../menu-items/menu-item.entity");
const orders_controller_1 = require("./orders.controller");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
const roles_guard_1 = require("../common/roles.guard");
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                order_entity_1.Order,
                order_item_entity_1.OrderItem,
                menu_item_entity_1.MenuItem
            ]),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET ||
                    'DEV_ONLY_CHANGE_THIS_SECRET'
            })
        ],
        controllers: [
            orders_controller_1.OrdersController
        ],
        providers: [
            jwt_auth_guard_1.JwtAuthGuard,
            roles_guard_1.RolesGuard
        ]
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map