import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from '../../../domain/entity/product.entity';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';

export interface UpdateProductCommand {
  id: string;
  name: string;
  price: number;
  description: string;
  stock?: number;
}

@Injectable()
export class UpdateProductService {
  constructor(private readonly productRepository: ProductRepositoryInterface) {}

  async execute(command: UpdateProductCommand): Promise<Product> {
    const product = await this.productRepository.findById(command.id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.update(command.name, command.price, command.description, command.stock);
    return this.productRepository.save(product);
  }
}
