import { ListProductsService } from '../product/list-product.service';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';
import { Product } from '../../../domain/entity/product.entity';

describe('ListProductsService', () => {
  it('liste tous les produits si filtre non fourni', async () => {
    const repo = new InMemoryProductRepository();
    repo._seed([
      new Product('p1', 'A', 10, 'd', 0, true),
      new Product('p2', 'B', 20, 'd', 0, false),
    ]);

    const service = new ListProductsService(repo);
    const all = await service.execute();

    expect(all).toHaveLength(2);
  });

  it('filtre par isActive=true', async () => {
    const repo = new InMemoryProductRepository();
    repo._seed([
      new Product('p1', 'A', 10, 'd', 0, true),
      new Product('p2', 'B', 20, 'd', 0, false),
    ]);

    const service = new ListProductsService(repo);
    const active = await service.execute(true);

    expect(active).toHaveLength(1);
    expect(active[0].id).toBe('p1');
  });
});
