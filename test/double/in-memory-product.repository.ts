import { Product } from '../../src/order/domain/entity/product.entity';
import { ProductRepositoryInterface } from '../../src/order/domain/port/product-repository.interface';

export class InMemoryProductRepository implements ProductRepositoryInterface {
  private store = new Map<string, Product>();
  private linkedToOrder = new Set<string>();

  async save(product: Product): Promise<Product> {
    this.store.set(product.id, product);
    return product;
  }
  async findById(id: string): Promise<Product | null> {
    return this.store.get(id) ?? null;
  }
  async findAll(isActive?: boolean): Promise<Product[]> {
    const all = Array.from(this.store.values());
    if (isActive === undefined) return all;
    return all.filter(p => p.isActive === isActive);
  }
  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
  async isProductLinkedToOrder(productId: string): Promise<boolean> {
    return this.linkedToOrder.has(productId);
  }

  // helpers
  _seed(products: Product[]) { products.forEach(p => this.store.set(p.id, p)); }
  _markLinked(productId: string) { this.linkedToOrder.add(productId); }
}
