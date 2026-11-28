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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItemsController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_item_entity_1 = require("./order-item.entity");
const order_entity_1 = require("../orders/order.entity");
const menu_item_entity_1 = require("../menu-items/menu-item.entity");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
let OrderItemsController = class OrderItemsController {
    constructor(lines, orders, menu) {
        this.lines = lines;
        this.orders = orders;
        this.menu = menu;
    }
    async owned(id, req) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (req.user.role !== 'admin' &&
            order.UserID !== req.user.sub) {
            throw new common_1.ForbiddenException('Not your order');
        }
        if (order.OrderStatus !== 'pending') {
            throw new common_1.ForbiddenException('Only pending orders can be edited');
        }
        return order;
    }
    async list(id, req) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (req.user.role !== 'admin' &&
            order.UserID !== req.user.sub) {
            throw new common_1.ForbiddenException();
        }
        return this.lines.find({
            where: {
                OrderID: id
            }
        });
    }
    async add(id, body, req) {
        const order = await this.owned(id, req);
        const item = await this.menu.findOne({
            where: {
                MenuItemID: Number(body.menuItemId),
                IsAvailable: true
            }
        });
        if (!item) {
            throw new common_1.NotFoundException('Menu item not found');
        }
        const quantity = Number(body.quantity);
        if (!Number.isInteger(quantity) ||
            quantity <= 0) {
            throw new common_1.BadRequestException('Quantity must be positive');
        }
        const subtotal = Number(item.Price) * quantity;
        const line = await this.lines.save(this.lines.create({
            OrderID: id,
            MenuItemID: item.MenuItemID,
            Quantity: quantity,
            UnitPrice: String(item.Price),
            Subtotal: subtotal.toFixed(2)
        }));
        const all = await this.lines.find({
            where: {
                OrderID: id
            }
        });
        order.TotalAmount = all
            .reduce((sum, row) => sum + Number(row.Subtotal), 0)
            .toFixed(2);
        await this.orders.save(order);
        return line;
    }
};
exports.OrderItemsController = OrderItemsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)('orderId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], OrderItemsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Param)('orderId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", Promise)
], OrderItemsController.prototype, "add", null);
exports.OrderItemsController = OrderItemsController = __decorate([
    (0, common_1.Controller)('orders/:orderId/order-items'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(2, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrderItemsController);
//# sourceMappingURL=order-items.controller.js.map