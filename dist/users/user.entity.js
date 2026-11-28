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
exports.User = void 0;
const typeorm_1 = require("typeorm");
const order_entity_1 = require("../orders/order.entity");
let User = class User {
};
exports.User = User;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({
        name: 'UserID'
    }),
    __metadata("design:type", Number)
], User.prototype, "UserID", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'FullName',
        type: 'varchar',
        length: 100
    }),
    __metadata("design:type", String)
], User.prototype, "FullName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'Email',
        type: 'varchar',
        length: 150,
        unique: true
    }),
    __metadata("design:type", String)
], User.prototype, "Email", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'PasswordHash',
        type: 'varchar',
        length: 255,
        select: false
    }),
    __metadata("design:type", String)
], User.prototype, "PasswordHash", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'Role',
        type: 'enum',
        enum: ['customer', 'admin'],
        default: 'customer'
    }),
    __metadata("design:type", String)
], User.prototype, "Role", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        name: 'CreatedAt',
        type: 'datetime'
    }),
    __metadata("design:type", Date)
], User.prototype, "CreatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_entity_1.Order, order => order.user),
    __metadata("design:type", Array)
], User.prototype, "Orders", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('Users')
], User);
//# sourceMappingURL=user.entity.js.map