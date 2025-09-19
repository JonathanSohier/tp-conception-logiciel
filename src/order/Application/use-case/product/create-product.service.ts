import { Injectable, BadRequestException } from '@nestjs/common';
import { Product } from '../../../domain/entity/product.entity';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';
import { v4 as uuid } from 'uuid';

export interface CreateProductCommand {
  name: string;
  price: number;
  description: string;
  stock?: number;
  isActive?: boolean;
}

@Injectable()
export class CreateProductService {
  constructor(private readonly productRepository: ProductRepositoryInterface) {}

  async execute(command: CreateProductCommand): Promise<Product> {
    if (!command.name || !command.price || !command.description) {
      throw new BadRequestException('Name, price and description are required');
    }

    const product = new Product(
      uuid(),
      command.name,
      command.price,
      command.description,
      command.stock ?? 0,
      command.isActive ?? true,
    );

    return this.productRepository.save(product);
  }
}
