import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * Sharpener – Concrete Component (Decorator Pattern)
 * Represents the Sharpener stationery item at $18 NZD per unit.
 */
export class Sharpener implements StationeryItem {
  private readonly UNIT_PRICE = 18;
  private quantity: number;

  constructor(quantity: number = 1) {
    this.quantity = quantity;
  }

  /** Returns the name of the item */
  getName(): string {
    return 'Sharpener';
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
