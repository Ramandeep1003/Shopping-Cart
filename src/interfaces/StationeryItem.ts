/**
 * StationeryItem Interface
 * Common interface for all stationery item classes.
 * This serves as the base component in the Decorator Pattern.
 */
export interface StationeryItem {
  /**
   * Returns the total cost of the item (unit price × quantity)
   */
  getTotalCost(): number;

  /**
   * Returns the name of the stationery item
   */
  getName(): string;

  /**
   * Returns the unit price of the item in NZD
   */
  getUnitPrice(): number;
}
