import { Injectable, BadRequestException } from '@nestjs/common';
import { Promotion } from '../../../domain/entity/promotion.entity';
import { PromotionRepositoryInterface } from '../../../domain/port/promotion-repository.interface';
import { v4 as uuid } from 'uuid';

export interface CreatePromotionCommand {
  name: string;
  code: string;
  amount?: number;
}

@Injectable()
export class CreatePromotionService {
  constructor(private readonly repository: PromotionRepositoryInterface) {}

  async execute(cmd: CreatePromotionCommand): Promise<Promotion> {
    if (!cmd.name || !cmd.code) {
      throw new BadRequestException('Name and code are required');
    }
    const promo = new Promotion(uuid(), cmd.name, cmd.code, cmd.amount);
    return this.repository.save(promo);
  }
}
