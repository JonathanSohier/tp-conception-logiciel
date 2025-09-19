import { CreateOrderService } from '../order/create-order.service';
import { InMemoryOrderRepository } from '../../../../../test/double/in-memory-order.repository';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';
import { Product } from '../../../domain/entity/product.entity';

describe('CreateOrderService', () => {
  it('crée une commande PENDING', async () => {
    const orderRepo = new InMemoryOrderRepository();
    const productRepo = new InMemoryProductRepository();

    const prod = new Product('p1', 'Unique', 1000, 'x', 1, true);
    productRepo._seed([prod]);

    const service = new CreateOrderService(orderRepo, productRepo, email);

    const order = await service.execute({
      customerName: 'Alice',
      shippingAddress: 'A',
      invoiceAddress: 'A',
      items: [{ productId: 'p1', quantity: 1 }],
    });

    expect(order.id).toBeDefined();
    expect(order.status).toBe('PENDING');
    expect(order.totalAmount).toBe(1000);
    expect(order.items).toHaveLength(1);

    const updated = await productRepo.findById('p1');
    expect(updated!.stock).toBe(0);
    expect(emailSpy.sent.some(m => m.to === 'admin@test.fr')).toBe(true);
  });
});
