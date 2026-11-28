import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
  ParseIntPipe,
  NotFoundException,
  BadRequestException,
  ConflictException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MenuItem } from './menu-item.entity';
import { Category } from '../categories/category.entity';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('menu-items')
export class MenuItemsController {

  constructor(
    @InjectRepository(MenuItem)
    private items: Repository<MenuItem>,

    @InjectRepository(Category)
    private categories: Repository<Category>
  ) {}

  @Get()
  async findAll(
    @Query('categoryId') categoryId?: string,
    @Query('available') available?: string
  ) {

    const where: any = {};

    if (categoryId) {
      where.CategoryID = Number(categoryId);
    }

    if (available !== undefined) {
      if (!['true', 'false'].includes(available)) {
        throw new BadRequestException(
          'available must be true or false'
        );
      }

      where.IsAvailable = available === 'true';
    }

    return this.items.find({
      where,
      relations: ['category']
    });
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number
  ) {

    const item = await this.items.findOne({
      where: {
        MenuItemID: id
      },
      relations: ['category']
    });

    if (!item) {
      throw new NotFoundException(
        'Menu item not found'
      );
    }

    return item;
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async create(@Body() body: any) {

    const category = await this.categories.findOne({
      where: {
        CategoryID: Number(body.CategoryID)
      }
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found'
      );
    }

    const price = Number(body.Price);

    if (!Number.isFinite(price) || price < 0) {
      throw new BadRequestException(
        'Price must be a non-negative number'
      );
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

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const item = await this.items.findOne({
      where: {
        MenuItemID: id
      }
    });

    if (!item) {
      throw new NotFoundException(
        'Menu item not found'
      );
    }

    const category = await this.categories.findOne({
      where: {
        CategoryID: Number(body.CategoryID)
      }
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found'
      );
    }

    const price = Number(body.Price);

    if (!Number.isFinite(price) || price < 0) {
      throw new BadRequestException(
        'Invalid price'
      );
    }

    item.CategoryID = category.CategoryID;
    item.ItemName = body.ItemName;
    item.Description = body.Description || null;
    item.Price = price.toFixed(2);
    item.IsAvailable = body.IsAvailable ?? true;

    return this.items.save(item);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {

    const item = await this.items.findOne({
      where: {
        MenuItemID: id
      }
    });

    if (!item) {
      throw new NotFoundException(
        'Menu item not found'
      );
    }

    if (body.CategoryID !== undefined) {

      const category = await this.categories.findOne({
        where: {
          CategoryID: Number(body.CategoryID)
        }
      });

      if (!category) {
        throw new NotFoundException(
          'Category not found'
        );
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
        throw new BadRequestException(
          'Invalid price'
        );
      }

      item.Price = price.toFixed(2);
    }

    if (body.IsAvailable !== undefined) {
      item.IsAvailable = body.IsAvailable;
    }

    return this.items.save(item);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async remove(
    @Param('id', ParseIntPipe) id: number
  ) {

    const item = await this.items.findOne({
      where: {
        MenuItemID: id
      }
    });

    if (!item) {
      throw new NotFoundException(
        'Menu item not found'
      );
    }

    try {
      await this.items.remove(item);
    } catch {
      throw new ConflictException(
        'Cannot delete a menu item used in an order'
      );
    }

    return {
      message: 'Menu item deleted successfully'
    };
  }
}