import { Order } from '../entity/order.entity';

export interface OrderRepositoryInterface {
  save(order: Order): Promise<Order>;
  findById(id: string): Promise<Order | null>;
  findAll(): Promise<Order[]>;
  deleteOrder(id: string): Promise<void>;
}
