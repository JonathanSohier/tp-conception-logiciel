import { BadRequestException } from '@nestjs/common';

export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELED = 'CANCELED',
}

export type OrderItem = {
  productId: string;
  quantity: number;
  unitPrice: number; 
};

export interface CreateOrderCommand {
  id: string;
  customerName: string;
  shippingAddress: string;
  invoiceAddress: string;
  items?: Array<{ productId: string; unitPrice: number; quantity: number }>;
}

export class Order {
  private _id: string;
  private _customerName: string;
  private _shippingAddress: string;
  private _invoiceAddress: string;
  private _status: OrderStatus = OrderStatus.PENDING;
  private _items: OrderItem[] = [];
  private _totalAmount = 0;
  private _appliedPromotionCode?: string;

  constructor(cmd: CreateOrderCommand) {
    if (!cmd.id || !cmd.customerName || !cmd.shippingAddress || !cmd.invoiceAddress) {
      throw new BadRequestException('Missing required fields');
    }
    this._id = cmd.id;
    this._customerName = cmd.customerName;
    this._shippingAddress = cmd.shippingAddress;
    this._invoiceAddress = cmd.invoiceAddress;
    if (cmd.items?.length) {
      cmd.items.forEach(i => this.addItem(i.productId, i.unitPrice, i.quantity));
    }
  }

  get id() { return this._id; }
  get status() { return this._status; }
  get items() { return [...this._items]; }
  get totalAmount() { return this._totalAmount; }
  get customerName() { return this._customerName; }
  get shippingAddress() { return this._shippingAddress; }
  get invoiceAddress() { return this._invoiceAddress; }
  get appliedPromotionCode() { return this._appliedPromotionCode; }

  public addItem(productId: string, unitPrice: number, quantity: number): void {
    if (this._status !== OrderStatus.PENDING) {
      throw new BadRequestException('Order is not in PENDING status');
    }
    if (!productId || unitPrice <= 0 || quantity <= 0) {
      throw new BadRequestException('Invalid item');
    }

    const existing = this._items.find(i => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this._items.push({ productId, unitPrice, quantity });
    }
    this.recalculateTotal();
  }

  public applyAbsolutePromotion(amount: number, code: string): void {
    if (amount <= 0) throw new BadRequestException('Invalid promotion amount');
    const newTotal = Math.max(0, this._totalAmount - amount);
    this._totalAmount = newTotal;
    this._appliedPromotionCode = code;
  }

  private recalculateTotal(): void {
    this._totalAmount = this._items.reduce(
      (sum, i) => sum + i.unitPrice * i.quantity,
      0,
    );
  }
}
