import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Order } from '../../../domain/entity/order.entity';
import { OrderRepositoryInterface } from '../../../domain/port/order-repository.interface';
import { ProductRepositoryInterface } from '../../../domain/port/product-repository.interface';
import { EmailServiceInterface } from '../../../domain/port/email-service.interface';

export interface CreateOrderDto {
  customerName: string;
  shippingAddress: string;
  invoiceAddress: string;
  items?: Array<{ productId: string; quantity: number }>;
}

@Injectable()
export class CreateOrderService {
  constructor(
    private readonly orderRepository: OrderRepositoryInterface,
    private readonly productRepository: ProductRepositoryInterface,
    private readonly emailService: EmailServiceInterface,
  ) {}

  public async execute(dto: CreateOrderDto): Promise<Order> {
    const id = uuid();
    const order = new Order({
      id,
      customerName: dto.customerName,
      shippingAddress: dto.shippingAddress,
      invoiceAddress: dto.invoiceAddress,
    });

    if (dto.items?.length) {
      for (const { productId, quantity } of dto.items) {
        const product = await this.productRepository.findById(productId);
        if (!product) throw new NotFoundException('Product not found');
        product.decrementStock(quantity);
        order.addItem(product.id, product.price, quantity);
        await this.productRepository.save(product);
        if (product.stock === 0) {
          await this.emailService.send(
            'admin@test.fr',
            'Rupture de stock',
            `Le produit ${product.name} est en rupture de stock.`,
          );
        }
      }
    }

    return this.orderRepository.save(order);
  }
}
