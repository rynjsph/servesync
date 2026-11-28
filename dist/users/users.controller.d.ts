import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersController {
    private repo;
    constructor(repo: Repository<User>);
    profile(req: any): Promise<{
        userId: number;
        fullName: string;
        email: string;
        role: "customer" | "admin";
        createdAt: Date;
    }>;
}
