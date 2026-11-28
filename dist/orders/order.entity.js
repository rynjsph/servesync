"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../users/user.entity");
const order_item_entity_1 = require("../order-items/order-item.entity");
const payment_entity_1 = require("../payments/payment.entity");
let Order = class Order {
};
exports.Order = Order;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({
        name: 'OrderID'
    }),
    __metadata("design:type", Number)
], Order.prototype, "OrderID", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'UserID'
    }),
    __metadata("design:type", Number)
], Order.prototype, "UserID", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        name: 'OrderDate',
        type: 'datetime'
    }),
    __metadata("design:type", Date)
], Order.prototype, "OrderDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'OrderStatus',
        type: 'enum',
        enum: [
            'pending',
            'preparing',
            'ready',
            'completed',
            'cancelled'
        ],
        default: 'pending'
    }),
    __metadata("design:type", String)
], Order.prototype, "OrderStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'TotalAmount',
        type: 'decimal',
        precision: 10,
        scale: 2,
        default: 0
    }),
    __metadata("design:type", String)
], Order.prototype, "TotalAmount", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, user => user.Orders, {
        onDelete: 'RESTRICT'
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'UserID'
    }),
    __metadata("design:type", user_entity_1.User)
], Order.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_item_entity_1.OrderItem, line => line.order, {
        cascade: true
    }),
    __metadata("design:type", Array)
], Order.prototype, "OrderItems", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => payment_entity_1.Payment, payment => payment.order),
    __metadata("design:type", payment_entity_1.Payment)
], Order.prototype, "payment", void 0);
exports.Order = Order = __decorate([
    (0, typeorm_1.Entity)('Orders')
], Order);
//# sourceMappingURL=order.entity.js.map