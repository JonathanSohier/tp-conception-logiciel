import { Promotion } from '../entity/promotion.entity';

export interface PromotionRepositoryInterface {
  save(promo: Promotion): Promise<Promotion>;
  findByCode(code: string): Promise<Promotion | null>;
}
