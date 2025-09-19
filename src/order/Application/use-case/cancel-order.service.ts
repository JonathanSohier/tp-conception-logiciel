import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateOrderCommand, Order } from 'src/order/domain/entity/product.entity';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';


export class CancelOrderService {
  constructor(private readonly orderRepository: OrderRepositoryInterface){}

  async cancelOrder(orderId: string, cancelReason : string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundException('Pas de commande');
    }

    order.cancelOrder(cancelReason)

    return await order;
  }
}
