import { BadRequestException } from '@nestjs/common';
import { CreateOrderCommand, Order } from 'src/order/domain/entity/product.entity';
import OrderRepository from 'src/order/infrastructure/order.repository';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';


export class CreateOrderService {
  constructor(private readonly orderRepository: OrderRepositoryInterface){}

  async execute(createOrderCommand: CreateOrderCommand): Promise<Order> {
    const order = new Order(createOrderCommand);

    return await this.orderRepository.save(order);
  }
}
