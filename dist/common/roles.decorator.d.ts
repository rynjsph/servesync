export declare const ROLES_KEY = "roles";
export type UserRole = 'customer' | 'admin';
export declare const Roles: (...roles: UserRole[]) => import("@nestjs/common").CustomDecorator<string>;
