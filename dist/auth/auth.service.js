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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../users/user.entity");
let AuthService = class AuthService {
    constructor(users, jwt) {
        this.users = users;
        this.jwt = jwt;
    }
    async register(dto) {
        const existing = await this.users.findOne({
            where: {
                Email: dto.Email
            }
        });
        if (existing) {
            throw new common_1.ConflictException('Email already registered');
        }
        const passwordHash = await bcrypt.hash(dto.Password, 10);
        const user = this.users.create({
            FullName: dto.FullName,
            Email: dto.Email,
            PasswordHash: passwordHash,
            Role: 'customer'
        });
        const saved = await this.users.save(user);
        return {
            message: 'Registration successful',
            user: {
                userId: saved.UserID,
                fullName: saved.FullName,
                email: saved.Email,
                role: saved.Role,
                createdAt: saved.CreatedAt
            }
        };
    }
    async login(dto) {
        const user = await this.users
            .createQueryBuilder('user')
            .addSelect('user.PasswordHash')
            .where('user.Email = :email', {
            email: dto.Email
        })
            .getOne();
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const passwordValid = await bcrypt.compare(dto.Password, user.PasswordHash);
        if (!passwordValid) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const payload = {
            sub: user.UserID,
            email: user.Email,
            role: user.Role
        };
        const accessToken = this.jwt.sign(payload);
        return {
            message: 'Login successful',
            accessToken,
            user: {
                userId: user.UserID,
                fullName: user.FullName,
                email: user.Email,
                role: user.Role
            }
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map