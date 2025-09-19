import { SetShippingAddressOrderService } from './set-shipping-address-order.service';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';
import { Order, OrderStatus } from '../../domain/entity/product.entity';

describe('SetShippingAddressOrderService', () => {
  let service: SetShippingAddressOrderService;
  let orderRepository: OrderRepositoryInterface;

  const mockOrderRepository = {
    findById: jest.fn(),
    save: jest.fn(),
  };

  it('devrait lancer une erreur si la commande ne peut pas être modifiée', async () => {
    const order = new Order({
      customerName: 'Jonathan',
      items: [{ productName: 'Produit 1', price: 100, quantity: 1 }],
      shippingAddress: '12 Rue des Lilas',
      invoiceAddress: '12 Rue des Lilas',
    });

    order.status = OrderStatus.PAID; // Commande déjà payée, donc non modifiable pour adresse de livraison

    mockOrderRepository.findById.mockResolvedValue(order);

    await expect(service.execute('12345', '25 Rue des Violettes')).rejects.toThrow(
      new Error('Commande non payée'),
    );

    expect(mockOrderRepository.findById).toHaveBeenCalledWith('12345');
    expect(mockOrderRepository.save).not.toHaveBeenCalled();
  });
});
