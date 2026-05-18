import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * ExerciseBooks – Concrete Component (Decorator Pattern)
 * Represents the Exercise Books stationery item at $30 NZD per unit.
 */
export class ExerciseBooks implements StationeryItem {
  private readonly UNIT_PRICE = 30;
  private quantity: number;

  constructor(quantity: number = 1) {
    this.quantity = quantity;
  }

  /** Returns the name of the item */
  getName(): string {
    return 'Exercise Books';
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
