import { CreatePromotionService } from '../promotion/create-promotion.service';
import { InMemoryPromotionRepository } from '../../../../../test/double/in-memory-promotion.repository';

describe('CreatePromotionService', () => {
  it('crée une promo avec amount par défaut 1500', async () => {
    const repo = new InMemoryPromotionRepository();
    const service = new CreatePromotionService(repo);

    const promo = await service.execute({ name: 'Cool', code: 'COOL' });

    expect(promo.id).toBeDefined();
    expect(promo.name).toBe('Cool');
    expect(promo.code).toBe('COOL');
    expect(promo.amount).toBe(1500);
  });

  it('refuse sans name ou code', async () => {
    const service = new CreatePromotionService(new InMemoryPromotionRepository());
    await expect(service.execute({ name: '', code: '' } as any))
      .rejects.toThrow('Name and code are required');
  });
});
