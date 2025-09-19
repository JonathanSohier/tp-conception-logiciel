
import { Injectable } from '@nestjs/common';
import { Product } from '../../../domain/entity/product.entity';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';

@Injectable()
export class ListProductsService {
  constructor(private readonly productRepository: ProductRepositoryInterface) {}

  async execute(isActive?: boolean): Promise<Product[]> {
    return this.productRepository.findAll(isActive);
  }
}
