import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './auth.dto';
export declare class AuthController {
    private service;
    constructor(service: AuthService);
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
