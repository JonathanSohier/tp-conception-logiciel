import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';

@Injectable()
export class DeleteProductService {
  constructor(private readonly productRepository: ProductRepositoryInterface) {}

  async execute(productId: string): Promise<void> {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const isLinked = await this.productRepository.isProductLinkedToOrder(productId);
    if (isLinked) {
      throw new BadRequestException('Cannot delete product linked to an existing order');
    }

    await this.productRepository.delete(productId);
  }
}
