import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderRepositoryInterface } from '../../../domain/port/order-repository.interface';
import { PromotionRepositoryInterface } from '../../../domain/port/promotion-repository.interface';
import { Order } from '../../../domain/entity/order.entity';

export interface ApplyPromotionDto {
  orderId: string;
  code: string;
}

@Injectable()
export class ApplyPromotionService {
  constructor(
    private readonly orderRepository: OrderRepositoryInterface,
    private readonly promotionRepository: PromotionRepositoryInterface,
  ) {}

  async execute(dto: ApplyPromotionDto): Promise<Order> {
    const order = await this.orderRepository.findById(dto.orderId);
    if (!order) throw new NotFoundException('Order not found');

    const promo = await this.promotionRepository.findByCode(dto.code);
    if (!promo) throw new NotFoundException('Promotion not found');

    order.applyAbsolutePromotion(promo.amount, promo.code);
    return this.orderRepository.save(order);
  }
}
