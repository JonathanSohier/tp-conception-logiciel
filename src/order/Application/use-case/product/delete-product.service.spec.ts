import { DeleteProductService } from '../product/delete-product.service';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';
import { Product } from '../../../domain/entity/product.entity';

describe('DeleteProductService', () => {
  it('supprime un produit non lié à une commande', async () => {
    const repo = new InMemoryProductRepository();
    const p = new Product('p1', 'X', 10, 'd');
    repo._seed([p]);

    const service = new DeleteProductService(repo);

    await service.execute('p1');

    const after = await repo.findById('p1');
    expect(after).toBeNull();
  });

  it('refuse de supprimer un produit lié à une commande', async () => {
    const repo = new InMemoryProductRepository();
    const p = new Product('p2', 'Y', 10, 'd');
    repo._seed([p]);
    repo._markLinked('p2');

    const service = new DeleteProductService(repo);

    await expect(service.execute('p2'))
      .rejects.toThrow('Cannot delete product linked to an existing order');
  });

  it('lance NotFound si produit inexistant', async () => {
    const repo = new InMemoryProductRepository();
    const service = new DeleteProductService(repo);

    await expect(service.execute('unknown')).rejects.toThrow('Product not found');
  });
});
