import { UpdateProductService } from '../product/update-product.service';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';
import { Product } from '../../../domain/entity/product.entity';

describe('UpdateProductService', () => {
  it('met à jour un produit existant', async () => {
    const repo = new InMemoryProductRepository();
    const existing = new Product('p1', 'Old', 10, 'Old desc', 5, true);
    repo._seed([existing]);

    const service = new UpdateProductService(repo);

    const updated = await service.execute({
      id: 'p1',
      name: 'New',
      price: 20,
      description: 'New desc',
      stock: 7,
    });

    expect(updated.id).toBe('p1');
    expect(updated.name).toBe('New');
    expect(updated.price).toBe(20);
    expect(updated.description).toBe('New desc');
    expect(updated.stock).toBe(7);
  });

  it('lance NotFound si produit inexistant', async () => {
    const repo = new InMemoryProductRepository();
    const service = new UpdateProductService(repo);

    await expect(
      service.execute({ id: 'unknown', name: 'x', price: 1, description: 'x' }),
    ).rejects.toThrow('Product not found');
  });

  it('valide les champs requis', async () => {
    const repo = new InMemoryProductRepository();
    const existing = new Product('p2', 'A', 1, 'd');
    repo._seed([existing]);
    const service = new UpdateProductService(repo);

    await expect(
      service.execute({ id: 'p2', name: '', price: 10, description: 'x' } as any),
    ).rejects.toThrow('Name, price and description are required');
  });
});
