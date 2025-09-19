import { ApplyPromotionService } from '../promotion/apply-promotion.service';
import { InMemoryOrderRepository } from '../../../../../test/double/in-memory-order.repository';
import { InMemoryPromotionRepository } from '../../../../../test/double/in-memory-promotion.repository';
import { Order } from '../../../domain/entity/order.entity';
import { Promotion } from '../../../domain/entity/promotion.entity';

describe('ApplyPromotionService', () => {
  it('applique une promo et sauvegarde la commande', async () => {
    const orderRepo = new InMemoryOrderRepository();
    const promoRepo = new InMemoryPromotionRepository();

    const order = new Order({
      id: 'o1',
      customerName: 'A',
      shippingAddress: 'S',
      invoiceAddress: 'I',
      items: [{ productId: 'p1', unitPrice: 1000, quantity: 2 }], 
    });
    await orderRepo.save(order);

    const promo = new Promotion('pr1', 'Promo', 'PROMO', 1500);
    await promoRepo.save(promo);

    const service = new ApplyPromotionService(orderRepo, promoRepo);
    const updated = await service.execute({ orderId: 'o1', code: 'PROMO' });

    expect(updated.totalAmount).toBe(500);
    expect(updated.appliedPromotionCode).toBe('PROMO');
  });

  it('NotFound si order inexistant', async () => {
    const service = new ApplyPromotionService(
      new InMemoryOrderRepository(),
      new InMemoryPromotionRepository(),
    );
    await expect(service.execute({ orderId: 'x', code: 'PROMO' }))
      .rejects.toThrow('Order not found');
  });

  it('NotFound si promo inexistante', async () => {
    const orderRepo = new InMemoryOrderRepository();
    const order = new Order({ id: 'o1', customerName: 'A', shippingAddress: 'S', invoiceAddress: 'I' });
    await orderRepo.save(order);

    const service = new ApplyPromotionService(orderRepo, new InMemoryPromotionRepository());
    await expect(service.execute({ orderId: 'o1', code: 'NOPE' }))
      .rejects.toThrow('Promotion not found');
  });
});
