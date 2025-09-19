import { Product } from '../entity/product.entity';

export interface ProductRepositoryInterface {
  save(product: Product): Promise<Product>;
  findById(id: string): Promise<Product | null>;
  findAll(isActive?: boolean): Promise<Product[]>;
  delete(id: string): Promise<void>;
  isProductLinkedToOrder(productId: string): Promise<boolean>;
}