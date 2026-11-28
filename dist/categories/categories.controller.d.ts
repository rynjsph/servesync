import { Repository } from 'typeorm';
import { Category } from './category.entity';
export declare class CategoriesController {
    private repo;
    constructor(repo: Repository<Category>);
    findAll(): Promise<Category[]>;
    findOne(id: number): Promise<Category>;
    create(body: any): Promise<Category>;
    update(id: number, body: any): Promise<Category>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
