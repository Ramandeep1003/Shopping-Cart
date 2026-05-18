import { useState, useEffect, useCallback } from 'react';
import { StationeryItem } from '../interfaces/StationeryItem';
import { ExerciseBooks } from '../classes/ExerciseBooks';
import { Pens } from '../classes/Pens';
import { Pencils } from '../classes/Pencils';
import { Sharpener } from '../classes/Sharpener';
import { GlueSticks } from '../classes/GlueSticks';
import { CartItemDecorator } from '../classes/CartItemDecorator';

/** Shape of each item row in the cart state */
interface CartEntry {
  id: string;
  baseItem: StationeryItem;
  selected: boolean;
  quantity: number;
  emoji: string;
}

/** Available quantity choices for each item */
const QUANTITY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/**
 * ShoppingCart – UI Class (Decorator Pattern)
 *
 * Renders checkboxes and quantity dropdowns for each stationery item.
 * Uses CartItemDecorator to dynamically compute per-item and total costs.
 * Total cost updates reactively via React state whenever selections change.
 */
export default function ShoppingCart() {
  // Initialise state: one entry per stationery item
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([
    { id: 'exercise-books', baseItem: new ExerciseBooks(), selected: false, quantity: 1, emoji: '📒' },
    { id: 'pens',           baseItem: new Pens(),          selected: false, quantity: 1, emoji: '🖊️' },
    { id: 'pencils',        baseItem: new Pencils(),        selected: false, quantity: 1, emoji: '✏️' },
    { id: 'sharpener',      baseItem: new Sharpener(),      selected: false, quantity: 1, emoji: '🔧' },
    { id: 'glue-sticks',   baseItem: new GlueSticks(),    selected: false, quantity: 1, emoji: '🗂️' },
  ]);

  // Total cost displayed after clicking the button
  const [displayedTotal, setDisplayedTotal] = useState<number | null>(null);
  // Per-item line totals shown in real time
  const [liveTotal, setLiveTotal] = useState<number>(0);
  // Animate total when it updates
  const [totalAnimKey, setTotalAnimKey] = useState(0);

  /**
   * Recalculate the live running total every time selections or quantities change.
   * Uses CartItemDecorator to wrap each selected base item and compute its cost.
   */
  useEffect(() => {
    const running = cartEntries.reduce((acc, entry) => {
      if (!entry.selected) return acc;
      // Decorator wraps the base item with the chosen quantity
      const decorated = new CartItemDecorator(entry.baseItem, entry.quantity);
      return acc + decorated.getTotalCost();
    }, 0);
    setLiveTotal(running);
    // If the user has already clicked "Display Total", keep it in sync
    if (displayedTotal !== null) {
      setDisplayedTotal(running);
      setTotalAnimKey(k => k + 1);
    }
  }, [cartEntries]);

  /** Toggle item selection */
  const handleCheckbox = useCallback((id: string) => {
    setCartEntries(prev =>
      prev.map(entry =>
        entry.id === id ? { ...entry, selected: !entry.selected } : entry
      )
    );
  }, []);

  /** Update quantity for a specific item */
  const handleQuantityChange = useCallback((id: string, qty: number) => {
    setCartEntries(prev =>
      prev.map(entry =>
        entry.id === id ? { ...entry, quantity: qty } : entry
      )
    );
  }, []);

  /** Display total cost on button click */
  const handleDisplayTotal = useCallback(() => {
    const total = cartEntries.reduce((acc, entry) => {
      if (!entry.selected) return acc;
      const decorated = new CartItemDecorator(entry.baseItem, entry.quantity);
      return acc + decorated.getTotalCost();
    }, 0);
    setDisplayedTotal(total);
    setTotalAnimKey(k => k + 1);
  }, [cartEntries]);

  /** Count selected items */
  const selectedCount = cartEntries.filter(e => e.selected).length;

  return (
    <div className="app-wrapper">
      <header className="shop-header">
        <div className="header-badge">✦ DECORATOR PATTERN ✦</div>
        <h1 className="shop-title">Stationery<br />Shop</h1>
        <p className="shop-subtitle">Weekly Checkpoint 3 — IA730001</p>
      </header>

      <main className="cart-container">
        <div className="cart-label">
          <span>Shopping Cart</span>
          {selectedCount > 0 && (
            <span className="item-count">{selectedCount} item{selectedCount !== 1 ? 's' : ''}</span>
          )}
        </div>

        <div className="item-list">
          {cartEntries.map(entry => {
            // Use decorator to get live per-item cost
            const decorated = new CartItemDecorator(entry.baseItem, entry.quantity);
            const lineCost = entry.selected ? decorated.getTotalCost() : 0;

            return (
              <div
                key={entry.id}
                className={`item-row ${entry.selected ? 'selected' : ''}`}
              >
                {/* Checkbox */}
                <label className="item-checkbox-label">
                  <input
                    type="checkbox"
                    className="item-checkbox"
                    checked={entry.selected}
                    onChange={() => handleCheckbox(entry.id)}
                  />
                  <span className="checkbox-custom" />
                </label>

                {/* Emoji icon */}
                <span className="item-emoji">{entry.emoji}</span>

                {/* Item name and unit price */}
                <div className="item-info">
                  <span className="item-name">{entry.baseItem.getName()}</span>
                  <span className="item-unit-price">${entry.baseItem.getUnitPrice()} NZD / unit</span>
                </div>

                {/* Quantity dropdown */}
                <div className="qty-wrapper">
                  <label htmlFor={`qty-${entry.id}`} className="qty-label">Qty</label>
                  <select
                    id={`qty-${entry.id}`}
                    className="qty-select"
                    value={entry.quantity}
                    onChange={e => handleQuantityChange(entry.id, Number(e.target.value))}
                    disabled={!entry.selected}
                  >
                    {QUANTITY_OPTIONS.map(q => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                {/* Line total */}
                <div className={`line-total ${entry.selected ? 'active' : ''}`}>
                  {entry.selected ? `$${lineCost}` : '—'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Display Total Button */}
        <div className="cart-footer">
          <div className="live-summary">
            {selectedCount === 0
              ? 'Select items to begin'
              : `${selectedCount} item${selectedCount !== 1 ? 's' : ''} · $${liveTotal} NZD`}
          </div>
          <button
            className="total-btn"
            onClick={handleDisplayTotal}
            disabled={selectedCount === 0}
          >
            Display Total Cost
          </button>
        </div>

        {/* Total cost display */}
        {displayedTotal !== null && (
          <div className="total-display" key={totalAnimKey}>
            <div className="total-label">Total Cost</div>
            <div className="total-amount">${displayedTotal} <span className="total-currency">NZD</span></div>
            <div className="total-breakdown">
              {cartEntries
                .filter(e => e.selected)
                .map(e => {
                  const d = new CartItemDecorator(e.baseItem, e.quantity);
                  return (
                    <div key={e.id} className="breakdown-row">
                      <span>{e.emoji} {e.baseItem.getName()} × {e.quantity}</span>
                      <span>${d.getTotalCost()}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
