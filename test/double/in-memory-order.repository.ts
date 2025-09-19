import { Order } from '../../src/order/domain/entity/order.entity';
import { OrderRepositoryInterface } from '../../src/order/domain/port/order-repository.interface';

export class InMemoryOrderRepository implements OrderRepositoryInterface {
  private store = new Map<string, Order>();

  async save(order: Order): Promise<Order> {
    this.store.set(order.id, order);
    return order;
  }

  async findById(id: string): Promise<Order | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(): Promise<Order[]> {
    return Array.from(this.store.values());
  }

  async deleteOrder(id: string): Promise<void> {
    this.store.delete(id);
  }
}
