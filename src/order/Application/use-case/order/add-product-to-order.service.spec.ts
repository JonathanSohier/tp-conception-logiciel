import { AddProductToOrderService } from '../order/add-product-to-order.service';
import { InMemoryOrderRepository } from '../../../../../test/double/in-memory-order.repository';
import { InMemoryProductRepository } from '../../../../../test/double/in-memory-product.repository';
import { Product } from '../../../domain/entity/product.entity';
import { Order, OrderStatus } from '../../../domain/entity/order.entity';

describe('AddProductToOrderService', () => {
  it('ajoute un item quand la commande est PENDING, décrémente stock, email si rupture', async () => {
    const orderRepo = new InMemoryOrderRepository();
    const productRepo = new InMemoryProductRepository();

    const prod = new Product('p1', 'Article', 500, 'x', 2, true);
    productRepo._seed([prod]);

    const order = new Order({
      id: 'o1',
      customerName: 'John',
      shippingAddress: 'S',
      invoiceAddress: 'I',
    });
    (order as any)._status = OrderStatus.PENDING;
    await orderRepo.save(order);

    const service = new AddProductToOrderService(orderRepo, productRepo);

    const updatedOrder = await service.execute({ orderId: 'o1', productId: 'p1', quantity: 2 });

    expect(updatedOrder.items).toHaveLength(1);
    expect(updatedOrder.totalAmount).toBe(1000);

    const updatedProduct = await productRepo.findById('p1');
    expect(updatedProduct!.stock).toBe(0);
    expect(emailSpy.sent.length).toBe(1);
  });

  it('NotFound si order inexistant', async () => {
    const service = new AddProductToOrderService(
      new InMemoryOrderRepository(),
      new InMemoryProductRepository(),
      email
    );
    await expect(service.execute({ orderId: 'x', productId: 'p', quantity: 1 }))
      .rejects.toThrow('Order not found');
  });

  it('NotFound si produit inexistant', async () => {
    const orderRepo = new InMemoryOrderRepository();
    const order = new Order({ id: 'o1', customerName: 'c', shippingAddress: 's', invoiceAddress: 'i' });
    await orderRepo.save(order);

    const service = new AddProductToOrderService(
      orderRepo,
      new InMemoryProductRepository(),
      email
    );

    await expect(service.execute({ orderId: 'o1', productId: 'nope', quantity: 1 }))
      .rejects.toThrow('Product not found');
  });
});
