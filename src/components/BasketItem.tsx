import { memo } from 'react';
import type { Product, BasketItem as BasketItemType } from '../types';

interface BasketItemProps {
  item: BasketItemType;
  product: Product;
  onAdd: (productCode: string) => void;
  onRemove: (productCode: string) => void;
}

/**
 * Basket item component - displays item with quantity controls
 * Memoized to prevent unnecessary re-renders
 */
export const BasketItem = memo(({ item, product, onAdd, onRemove }: BasketItemProps) => {
  return (
    <div className="basket-item">
      <div className="basket-item-info">
        <span className="basket-item-name">{product.name}</span>
        <span className="basket-item-details">
          {item.quantity} × ${product.price.toFixed(2)}
        </span>
      </div>
      <div className="basket-item-actions">
        <button
          className="btn btn-icon"
          onClick={() => onRemove(item.productCode)}
          aria-label="Remove one"
        >
          −
        </button>
        <span className="quantity">{item.quantity}</span>
        <button
          className="btn btn-icon"
          onClick={() => onAdd(item.productCode)}
          aria-label="Add one"
        >
          +
        </button>
      </div>
    </div>
  );
});

BasketItem.displayName = 'BasketItem';
