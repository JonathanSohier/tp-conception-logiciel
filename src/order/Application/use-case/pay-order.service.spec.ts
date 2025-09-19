import { PayOrderService } from './pay-order.service';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';
import { Order, OrderStatus } from '../../domain/entity/product.entity';

describe('PayOrderService', () => {
  let service: PayOrderService;
  let orderRepository: OrderRepositoryInterface;

  const mockOrderRepository = {
    findById: jest.fn(),
    save: jest.fn(),
  };

  it('devrait lancer une erreur si la commande est déjà payée', async () => {
    const order = new Order({
      customerName: 'Jonathan',
      items: [{ productName: 'Produit 1', price: 100, quantity: 1 }],
      shippingAddress: '12 Rue des Lilas',
      invoiceAddress: '12 Rue des Lilas',
    });

    order.status = OrderStatus.PAID;

    mockOrderRepository.findById.mockResolvedValue(order);

    await expect(service.execute('12345')).rejects.toThrow(
      new Error('Commande déjà payée'),
    );

    expect(mockOrderRepository.findById).toHaveBeenCalledWith('12345');
    expect(mockOrderRepository.save).not.toHaveBeenCalled();
  });
});
