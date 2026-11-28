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
exports.MenuItemsController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menu_item_entity_1 = require("./menu-item.entity");
const category_entity_1 = require("../categories/category.entity");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
const roles_guard_1 = require("../common/roles.guard");
const roles_decorator_1 = require("../common/roles.decorator");
let MenuItemsController = class MenuItemsController {
    constructor(items, categories) {
        this.items = items;
        this.categories = categories;
    }
    async findAll(categoryId, available) {
        const where = {};
        if (categoryId) {
            where.CategoryID = Number(categoryId);
        }
        if (available !== undefined) {
            if (!['true', 'false'].includes(available)) {
                throw new common_1.BadRequestException('available must be true or false');
            }
            where.IsAvailable = available === 'true';
        }
        return this.items.find({
            where,
            relations: ['category']
        });
    }
    async findOne(id) {
        const item = await this.items.findOne({
            where: {
                MenuItemID: id
            },
            relations: ['category']
        });
        if (!item) {
            throw new common_1.NotFoundException('Menu item not found');
        }
        return item;
    }
    async create(body) {
        const category = await this.categories.findOne({
            where: {
                CategoryID: Number(body.CategoryID)
            }
        });
        if (!category) {
            throw new common_1.NotFoundException('Category not found');
        }
        const price = Number(body.Price);
        if (!Number.isFinite(price) || price < 0) {
            throw new common_1.BadRequestException('Price must be a non-negative number');
        }
        const item = this.items.create({
            CategoryID: category.CategoryID,
            ItemName: body.ItemName,
            Description: body.Description || null,
            Price: price.toFixed(2),
            IsAvailable: body.IsAvailable ?? true
        });
        return this.items.save(item);
    }
    async replace(id, body) {
        const item = await this.items.findOne({
            where: {
                MenuItemID: id
            }
        });
        if (!item) {
            throw new common_1.NotFoundException('Menu item not found');
        }
        const category = await this.categories.findOne({
            where: {
                CategoryID: Number(body.CategoryID)
            }
        });
        if (!category) {
            throw new common_1.NotFoundException('Category not found');
        }
        const price = Number(body.Price);
        if (!Number.isFinite(price) || price < 0) {
            throw new common_1.BadRequestException('Invalid price');
        }
        item.CategoryID = category.CategoryID;
        item.ItemName = body.ItemName;
        item.Description = body.Description || null;
        item.Price = price.toFixed(2);
        item.IsAvailable = body.IsAvailable ?? true;
        return this.items.save(item);
    }
    async update(id, body) {
        const item = await this.items.findOne({
            where: {
                MenuItemID: id
            }
        });
        if (!item) {
            throw new common_1.NotFoundException('Menu item not found');
        }
        if (body.CategoryID !== undefined) {
            const category = await this.categories.findOne({
                where: {
                    CategoryID: Number(body.CategoryID)
                }
            });
            if (!category) {
                throw new common_1.NotFoundException('Category not found');
            }
            item.CategoryID = category.CategoryID;
        }
        if (body.ItemName !== undefined) {
            item.ItemName = body.ItemName;
        }
        if (body.Description !== undefined) {
            item.Description = body.Description;
        }
        if (body.Price !== undefined) {
            const price = Number(body.Price);
            if (!Number.isFinite(price) || price < 0) {
                throw new common_1.BadRequestException('Invalid price');
            }
            item.Price = price.toFixed(2);
        }
        if (body.IsAvailable !== undefined) {
            item.IsAvailable = body.IsAvailable;
        }
        return this.items.save(item);
    }
    async remove(id) {
        const item = await this.items.findOne({
            where: {
                MenuItemID: id
            }
        });
        if (!item) {
            throw new common_1.NotFoundException('Menu item not found');
        }
        try {
            await this.items.remove(item);
        }
        catch {
            throw new common_1.ConflictException('Cannot delete a menu item used in an order');
        }
        return {
            message: 'Menu item deleted successfully'
        };
    }
};
exports.MenuItemsController = MenuItemsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('categoryId')),
    __param(1, (0, common_1.Query)('available')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "replace", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MenuItemsController.prototype, "remove", null);
exports.MenuItemsController = MenuItemsController = __decorate([
    (0, common_1.Controller)('menu-items'),
    __param(0, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItem)),
    __param(1, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], MenuItemsController);
//# sourceMappingURL=menu-items.controller.js.map