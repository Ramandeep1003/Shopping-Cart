import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * GlueSticks – Concrete Component (Decorator Pattern)
 * Represents the Glue Sticks stationery item at $25 NZD per unit.
 */
export class GlueSticks implements StationeryItem {
  private readonly UNIT_PRICE = 25;
  private quantity: number;

  constructor(quantity: number = 1) {
    this.quantity = quantity;
  }

  /** Returns the name of the item */
  getName(): string {
    return 'Glue Sticks';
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
