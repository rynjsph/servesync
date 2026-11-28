import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
  NotFoundException,
  ConflictException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Category } from './category.entity';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('categories')
export class CategoriesController {

  constructor(
    @InjectRepository(Category)
    private repo: Repository<Category>
  ) {}

  @Get()
  findAll() {
    return this.repo.find();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number
  ) {

    const category = await this.repo.findOne({
      where: {
        CategoryID: id
      }
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found'
      );
    }

    return category;
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async create(@Body() body: any) {

    const name = String(body.CategoryName || '').trim();

    if (!name) {
      throw new ConflictException(
        'CategoryName is required'
      );
    }

    const category = this.repo.create({
      CategoryName: name,
      Description: body.Description || null
    });

    return this.repo.save(category);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const category = await this.repo.findOne({
      where: {
        CategoryID: id
      }
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found'
      );
    }

    if (body.CategoryName !== undefined) {
      category.CategoryName = body.CategoryName;
    }

    if (body.Description !== undefined) {
      category.Description = body.Description;
    }

    return this.repo.save(category);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async remove(
    @Param('id', ParseIntPipe) id: number
  ) {

    const category = await this.repo.findOne({
      where: {
        CategoryID: id
      }
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found'
      );
    }

    try {
      await this.repo.remove(category);
    } catch {
      throw new ConflictException(
        'Cannot delete a category that is being used by menu items'
      );
    }

    return {
      message: 'Category deleted successfully'
    };
  }
}