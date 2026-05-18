import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * Pens – Concrete Component (Decorator Pattern)
 * Represents the Pens stationery item at $12 NZD per unit.
 */
export class Pens implements StationeryItem {
  private readonly UNIT_PRICE = 12;
  private quantity: number;

  constructor(quantity: number = 1) {
    this.quantity = quantity;
  }

  /** Returns the name of the item */
  getName(): string {
    return 'Pens';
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
