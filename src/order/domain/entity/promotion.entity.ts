import { BadRequestException } from '@nestjs/common';

export class Promotion {
  private _id: string;
  private _name: string;
  private _code: string;
  private _amount: number;

  constructor(id: string, name: string, code: string, amount?: number) {
    if (!name || !code) throw new BadRequestException('Name and code are required');
    this._id = id;
    this._name = name;
    this._code = code;
    this._amount = amount ?? 1500;
  }

  get id() { return this._id; }
  get name() { return this._name; }
  get code() { return this._code; }
  get amount() { return this._amount; }
}
