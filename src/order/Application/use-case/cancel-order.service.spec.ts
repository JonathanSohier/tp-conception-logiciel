import { Order, OrderStatus } from 'src/order/domain/entity/product.entity';
import { CreateOrderService } from '../use-case/create-order.service';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';
import { BadRequestException } from '@nestjs/common';

class OrderRepositoryFake {
  async save(order) {
    return order;
  }
}

const orderRepositoryFake =
  new OrderRepositoryFake() as OrderRepositoryInterface;

describe("an order can't be created if the order have more than 5 item", () => {
  it('devrait échouer si la commande est déjà expédiée', async () => {
    const order = new Order({
      customerName: 'Jonathan',
      items: [{ productName: 'Produit 1', price: 20 , quantity : 1}],
      shippingAddress: '12 Rue des Lilas',
      invoiceAddress: '12 Rue des Lilas',
    });
    order.status = OrderStatus.SHIPPED;

    await expect(order.cancelOrder('Client a changé d’avis')).rejects.toThrow(
      new Error('Commande déjà envoyé'),
    );
  });
});
