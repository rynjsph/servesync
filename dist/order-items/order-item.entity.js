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
exports.OrderItem = void 0;
const typeorm_1 = require("typeorm");
const order_entity_1 = require("../orders/order.entity");
const menu_item_entity_1 = require("../menu-items/menu-item.entity");
let OrderItem = class OrderItem {
};
exports.OrderItem = OrderItem;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({
        name: 'OrderItemID'
    }),
    __metadata("design:type", Number)
], OrderItem.prototype, "OrderItemID", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'OrderID'
    }),
    __metadata("design:type", Number)
], OrderItem.prototype, "OrderID", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'MenuItemID'
    }),
    __metadata("design:type", Number)
], OrderItem.prototype, "MenuItemID", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'Quantity',
        type: 'int'
    }),
    __metadata("design:type", Number)
], OrderItem.prototype, "Quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'UnitPrice',
        type: 'decimal',
        precision: 10,
        scale: 2
    }),
    __metadata("design:type", String)
], OrderItem.prototype, "UnitPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'Subtotal',
        type: 'decimal',
        precision: 10,
        scale: 2
    }),
    __metadata("design:type", String)
], OrderItem.prototype, "Subtotal", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => order_entity_1.Order, order => order.OrderItems, {
        onDelete: 'CASCADE'
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'OrderID'
    }),
    __metadata("design:type", order_entity_1.Order)
], OrderItem.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => menu_item_entity_1.MenuItem, item => item.OrderItems, {
        onDelete: 'RESTRICT'
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'MenuItemID'
    }),
    __metadata("design:type", menu_item_entity_1.MenuItem)
], OrderItem.prototype, "menuItem", void 0);
exports.OrderItem = OrderItem = __decorate([
    (0, typeorm_1.Entity)('OrderItems')
], OrderItem);
//# sourceMappingURL=order-item.entity.js.map