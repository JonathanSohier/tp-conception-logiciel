import { PromotionRepositoryInterface } from '../../src/order/domain/port/promotion-repository.interface';
import { Promotion } from '../../src/order/domain/entity/promotion.entity';

export class InMemoryPromotionRepository implements PromotionRepositoryInterface {
  private byCode = new Map<string, Promotion>();

  async save(promo: Promotion): Promise<Promotion> {
    this.byCode.set(promo.code, promo);
    return promo;
  }
  async findByCode(code: string): Promise<Promotion | null> {
    return this.byCode.get(code) ?? null;
  }
}
