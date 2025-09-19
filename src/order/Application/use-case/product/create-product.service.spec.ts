import { CreateProductService } from '../product/create-product.service';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';

describe('CreateProductService', () => {
  it('crée un produit avec stock par défaut à 0 et isActive=true', async () => {
    const repo = new InMemoryProductRepository();
    const service = new CreateProductService(repo);

    const product = await service.execute({
      name: 'T-shirt',
      price: 25,
      description: 'Coton bio',
    });

    expect(product.id).toBeDefined();
    expect(product.name).toBe('T-shirt');
    expect(product.price).toBe(25);
    expect(product.description).toBe('Coton bio');
    expect(product.stock).toBe(0);
    expect(product.isActive).toBe(true);
  });

  it('refuse la création sans name/price/description', async () => {
    const repo = new InMemoryProductRepository();
    const service = new CreateProductService(repo);

    await expect(service.execute({ name: '', price: 10, description: 'x' } as any))
      .rejects.toThrow('Name, price and description are required');

    await expect(service.execute({ name: 'x', price: 0 as any, description: '' } as any))
      .rejects.toThrow('Name, price and description are required');
  });
});
