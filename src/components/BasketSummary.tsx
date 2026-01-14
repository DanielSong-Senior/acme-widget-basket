import { memo } from 'react';

interface BasketSummaryProps {
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
}

/**
 * Basket summary component - displays cost breakdown
 * Memoized to prevent unnecessary re-renders
 */
export const BasketSummary = memo(({ subtotal, discount, delivery, total }: BasketSummaryProps) => {
  return (
    <div className="basket-summary">
      <div className="summary-row">
        <span>Subtotal:</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      {discount > 0 && (
        <div className="summary-row discount">
          <span>Discount:</span>
          <span>−${discount.toFixed(2)}</span>
        </div>
      )}
      <div className="summary-row">
        <span>Delivery:</span>
        <span>
          {delivery === 0 ? (
            <span className="free-delivery">FREE</span>
          ) : (
            `$${delivery.toFixed(2)}`
          )}
        </span>
      </div>
      <div className="summary-row total">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );
});

BasketSummary.displayName = 'BasketSummary';
