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
exports.PaymentsController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./payment.entity");
const order_entity_1 = require("../orders/order.entity");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
const roles_guard_1 = require("../common/roles.guard");
const roles_decorator_1 = require("../common/roles.decorator");
let PaymentsController = class PaymentsController {
    constructor(payments, orders) {
        this.payments = payments;
        this.orders = orders;
    }
    async all(req) {
        if (req.user.role === 'admin') {
            return this.payments.find();
        }
        const own = await this.orders.find({
            where: {
                UserID: req.user.sub
            }
        });
        const ids = own.map(order => order.OrderID);
        return ids.length
            ? this.payments.find({
                where: ids.map(OrderID => ({ OrderID }))
            })
            : [];
    }
    async one(id, req) {
        const payment = await this.payments.findOne({
            where: {
                PaymentID: id
            }
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        const order = await this.orders.findOne({
            where: {
                OrderID: payment.OrderID
            }
        });
        if (req.user.role !== 'admin' &&
            order?.UserID !== req.user.sub) {
            throw new common_1.ForbiddenException('Not your payment');
        }
        return payment;
    }
    async create(body, req) {
        const order = await this.orders.findOne({
            where: {
                OrderID: Number(body.OrderID)
            }
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (req.user.role !== 'admin' &&
            order.UserID !== req.user.sub) {
            throw new common_1.ForbiddenException('Not your order');
        }
        const amount = Number(body.Amount);
        if (amount < 0 ||
            !Number.isFinite(amount)) {
            throw new common_1.BadRequestException('Invalid payment amount');
        }
        if (amount !== Number(order.TotalAmount)) {
            throw new common_1.BadRequestException('Payment amount must match order total');
        }
        const existing = await this.payments.findOne({
            where: {
                OrderID: order.OrderID
            }
        });
        if (existing) {
            throw new common_1.ConflictException('Payment already exists for this order');
        }
        const payment = this.payments.create({
            OrderID: order.OrderID,
            PaymentMethod: body.PaymentMethod,
            PaymentStatus: 'pending',
            Amount: amount.toFixed(2),
            PaidAt: null
        });
        return this.payments.save(payment);
    }
    async update(id, body) {
        const payment = await this.payments.findOne({
            where: {
                PaymentID: id
            }
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        const allowed = [
            'pending',
            'paid',
            'failed',
            'refunded'
        ];
        if (!allowed.includes(body.PaymentStatus)) {
            throw new common_1.BadRequestException('Invalid payment status');
        }
        payment.PaymentStatus = body.PaymentStatus;
        if (body.PaymentStatus === 'paid') {
            payment.PaidAt = body.PaidAt
                ? new Date(body.PaidAt)
                : new Date();
        }
        return this.payments.save(payment);
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "all", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "one", null);
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)('customer', 'admin'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "update", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, common_1.Controller)('payments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PaymentsController);
//# sourceMappingURL=payments.controller.js.map