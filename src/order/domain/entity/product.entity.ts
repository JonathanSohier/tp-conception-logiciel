import { BadRequestException } from '@nestjs/common';

export class Product {
  private _id: string;
  private _name: string;
  private _price: number;
  private _stock: number;
  private _isActive: boolean;
  private _description: string;

  constructor(
    id: string,
    name: string,
    price: number,
    description: string,
    stock: number = 0,
    isActive: boolean = true,
  ) {
    if (!name || !price || !description) {
      throw new BadRequestException('Name, price and description are required');
    }

    this._id = id;
    this._name = name;
    this._price = price;
    this._description = description;
    this._stock = stock ?? 0;
    this._isActive = isActive;
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get price(): number {
    return this._price;
  }

  get stock(): number {
    return this._stock;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get description(): string {
    return this._description;
  }

  update(name: string, price: number, description: string, stock?: number): void {
    if (!name || !price || !description) {
      throw new BadRequestException('Name, price and description are required');
    }

    this._name = name;
    this._price = price;
    this._description = description;
    if (stock !== undefined) {
      this._stock = stock;
    }
  }

  decrementStock(quantity: number): void {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be positive');
    }
    if (this._stock - quantity < 0) {
      throw new BadRequestException('Not enough stock');
    }
    this._stock -= quantity;
  }

  deactivate(): void {
    this._isActive = false;
  }

  activate(): void {
    this._isActive = true;
  }
}
