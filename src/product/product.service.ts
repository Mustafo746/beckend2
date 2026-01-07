import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name) private ProductModel: Model<Product>) { }
  async create(createProductDto: CreateProductDto) {
    const product = this.ProductModel.create(createProductDto)
    return this.ProductModel.create(createProductDto)
  }

  async findAll() {
    return await this.ProductModel.find()
  }

  async findOne(id: number) {
    const product = await this.ProductModel.findById(id)
    if (!product) { throw new NotFoundException() }
    return product
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.ProductModel.findById(id)
    if (!product) { throw new NotFoundException() }
    return this.ProductModel.findByIdAndUpdate(id, updateProductDto,)
  }

  async remove(id: number) {
    const product = await this.ProductModel.findById(id)
    if (!product) { throw new NotFoundException() }
    return this.ProductModel.findByIdAndDelete(id)
  }
}