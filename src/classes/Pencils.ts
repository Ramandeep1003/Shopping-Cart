import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * Pencils – Concrete Component (Decorator Pattern)
 * Represents the Pencils stationery item at $10 NZD per unit.
 */
export class Pencils implements StationeryItem {
  private readonly UNIT_PRICE = 10;
  private quantity: number;

  constructor(quantity: number = 1) {
    this.quantity = quantity;
  }

  /** Returns the name of the item */
  getName(): string {
    return 'Pencils';
  }

  /** Returns unit price in NZD */
  getUnitPrice(): number {
    return this.UNIT_PRICE;
  }

  /** Returns total cost: unit price × quantity */
  getTotalCost(): number {
    return this.UNIT_PRICE * this.quantity;
  }
}
