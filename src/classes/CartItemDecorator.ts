import { StationeryItem } from '../interfaces/StationeryItem';

/**
 * CartItemDecorator – Decorator (Decorator Pattern)
 *
 * Wraps any StationeryItem and dynamically recalculates the total cost
 * whenever the quantity changes. This is the core of the Decorator Pattern:
 * it extends the behaviour of the wrapped component without modifying it.
 */
export class CartItemDecorator implements StationeryItem {
  private wrappedItem: StationeryItem;
  private quantity: number;

  constructor(item: StationeryItem, quantity: number) {
    this.wrappedItem = item;
    this.quantity = quantity;
  }

  /** Returns the item name from the wrapped component */
  getName(): string {
    return this.wrappedItem.getName();
  }

  /** Returns the unit price from the wrapped component */
  getUnitPrice(): number {
    return this.wrappedItem.getUnitPrice();
  }

  /**
   * Dynamically computes total cost based on the current quantity.
   * This overrides the base component's behaviour – the essence of the decorator.
   */
  getTotalCost(): number {
    return this.wrappedItem.getUnitPrice() * this.quantity;
  }

  /** Update the quantity and recompute cost dynamically */
  setQuantity(quantity: number): void {
    this.quantity = quantity;
  }

  /** Returns current quantity */
  getQuantity(): number {
    return this.quantity;
  }
}
