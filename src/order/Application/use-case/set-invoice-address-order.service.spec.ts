import { SetInvoiceAddressOrderService } from './set-invoice-address-order.service';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';
import { Order, OrderStatus } from '../../domain/entity/product.entity';

describe('SetInvoiceAddressOrderService', () => {
  let service: SetInvoiceAddressOrderService;
  let orderRepository: OrderRepositoryInterface;

  const mockOrderRepository = {
    findById: jest.fn(),
    save: jest.fn(),
  };

  it('devrait lancer une erreur si l\'adresse de livraison n\'est pas définie', async () => {
    const order = new Order({
      customerName: 'Jonathan',
      items: [{ productName: 'Produit 1', price: 100, quantity: 1 }],
      shippingAddress: '12 Rue des Lilas',
      invoiceAddress: '12 Rue des Lilas',
    });

    order.status = OrderStatus.PENDING;  // L'adresse de livraison n'est pas encore définie

    mockOrderRepository.findById.mockResolvedValue(order);

    await expect(service.execute('12345', '25 Rue des Violettes')).rejects.toThrow(
      new Error('Adresse de Livraison non renségné'),
    );

    expect(mockOrderRepository.findById).toHaveBeenCalledWith('12345');
    expect(mockOrderRepository.save).not.toHaveBeenCalled();
  });
});
