import { NotFoundException } from '@nestjs/common';
import { Order } from 'src/order/domain/entity/product.entity';
import OrderRepository from 'src/order/infrastructure/order.repository';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';

export class PayOrderService {
  constructor(private readonly orderRepository: OrderRepositoryInterface) {}

  public async execute(orderId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundException('Pas de commande');
    }

    order.pay();

    return this.orderRepository.save(order);
  }
}
