import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { RegisterDto, LoginDto } from './auth.dto';
export declare class AuthService {
    private users;
    private jwt;
    constructor(users: Repository<User>, jwt: JwtService);
    register(dto: RegisterDto): Promise<{
        message: string;
        user: {
            userId: number;
            fullName: string;
            email: string;
            role: "customer" | "admin";
            createdAt: Date;
        };
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        accessToken: string;
        user: {
            userId: number;
            fullName: string;
            email: string;
            role: "customer" | "admin";
        };
    }>;
}
