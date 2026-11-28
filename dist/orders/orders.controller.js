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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./order.entity");
const order_item_entity_1 = require("../order-items/order-item.entity");
const menu_item_entity_1 = require("../menu-items/menu-item.entity");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
const roles_guard_1 = require("../common/roles.guard");
const roles_decorator_1 = require("../common/roles.decorator");
let OrdersController = class OrdersController {
    constructor(orders, lines, menu) {
        this.orders = orders;
        this.lines = lines;
        this.menu = menu;
    }
    async create(body) {
        const userId = Number(body.UserID);
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new common_1.BadRequestException('Valid UserID is required');
        }
        if (!Array.isArray(body.items) || body.items.length === 0) {
            throw new common_1.BadRequestException('At least one order item is required');
        }
        const order = this.orders.create({
            UserID: userId,
            OrderStatus: 'pending',
            TotalAmount: '0'
        });
        const saved = await this.orders.save(order);
        let total = 0;
        for (const row of body.items) {
            const menuItemId = Number(row.menuItemId);
            const quantity = Number(row.quantity);
            if (!Number.isInteger(menuItemId) || menuItemId <= 0) {
                throw new common_1.BadRequestException('Invalid menuItemId');
            }
            if (!Number.isInteger(quantity) || quantity <= 0) {
                throw new common_1.BadRequestException('Quantity must be a positive integer');
            }
            const item = await this.menu.findOne({
                where: {
                    MenuItemID: menuItemId,
                    IsAvailable: true
                }
            });
            if (!item) {
                throw new common_1.NotFoundException(`Available menu item ${menuItemId} not found`);
            }
            const price = Number(item.Price);
            const subtotal = price * quantity;
            total += subtotal;
            await this.lines.save(this.lines.create({
                OrderID: saved.OrderID,
                MenuItemID: item.MenuItemID,
                Quantity: quantity,
                UnitPrice: price.toFixed(2),
                Subtotal: subtotal.toFixed(2)
            }));
        }
        saved.TotalAmount = total.toFixed(2);
        await this.orders.save(saved);
        return this.orders.findOne({
            where: {
                OrderID: saved.OrderID
            },
            relations: {
                OrderItems: true
            }
        });
    }
    async all(status) {
        const where = {};
        if (status) {
            where.OrderStatus = status;
        }
        return this.orders.find({
            where,
            relations: {
                OrderItems: true
            },
            order: {
                OrderDate: 'DESC'
            }
        });
    }
    async mine(userId) {
        return this.orders.find({
            where: {
                UserID: userId
            },
            relations: {
                OrderItems: true
            },
            order: {
                OrderDate: 'DESC'
            }
        });
    }
    async summary() {
        const all = await this.orders.find();
        return {
            totalOrders: all.length,
            pendingOrders: all.filter(x => x.OrderStatus === 'pending').length,
            completedOrders: all.filter(x => x.OrderStatus === 'completed').length
        };
    }
    async one(id) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            },
            relations: {
                OrderItems: true,
                payment: true
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    async status(id, body) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        const allowed = [
            'pending',
            'preparing',
            'ready',
            'completed',
            'cancelled'
        ];
        if (!allowed.includes(body.OrderStatus)) {
            throw new common_1.BadRequestException('Invalid order status');
        }
        order.OrderStatus = body.OrderStatus;
        return this.orders.save(order);
    }
    async update(id, body) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        const allowed = [
            'pending',
            'preparing',
            'ready',
            'completed',
            'cancelled'
        ];
        if (body.OrderStatus &&
            !allowed.includes(body.OrderStatus)) {
            throw new common_1.BadRequestException('Invalid order status');
        }
        if (body.OrderStatus) {
            order.OrderStatus = body.OrderStatus;
        }
        return this.orders.save(order);
    }
    async remove(id) {
        const order = await this.orders.findOne({
            where: {
                OrderID: id
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        await this.orders.remove(order);
        return {
            message: 'Order deleted'
        };
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "all", null);
__decorate([
    (0, common_1.Get)('my'),
    __param(0, (0, common_1.Query)('userId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "mine", null);
__decorate([
    (0, common_1.Get)('summary'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "summary", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "one", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "status", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "remove", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map