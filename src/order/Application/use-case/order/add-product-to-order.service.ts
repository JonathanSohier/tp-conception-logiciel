import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderRepositoryInterface } from '../../../domain/port/order-repository.interface';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';
import { EmailServiceInterface } from '../../../domain/port/email-service.interface';
import { Order } from '../../../domain/entity/order.entity';

export interface AddProductToOrderDto {
  orderId: string;
  productId: string;
  quantity: number;
}

@Injectable()
export class AddProductToOrderService {
  constructor(
    private readonly orderRepository: OrderRepositoryInterface,
    private readonly productRepository: ProductRepositoryInterface,
    private readonly emailService: EmailServiceInterface,
  ) {}

  public async execute(dto: AddProductToOrderDto): Promise<Order> {
    const order = await this.orderRepository.findById(dto.orderId);
    if (!order) throw new NotFoundException('Order not found');

    const product = await this.productRepository.findById(dto.productId);
    if (!product) throw new NotFoundException('Product not found');
    product.decrementStock(dto.quantity);
    order.addItem(product.id, product.price, dto.quantity);
    await this.productRepository.save(product);
    const saved = await this.orderRepository.save(order);
    if (product.stock === 0) {
      await this.emailService.send(
        'admin@test.fr',
        'Rupture de stock',
        `Le produit ${product.name} est en rupture de stock.`,
      );
    }

    return saved;
  }
}
