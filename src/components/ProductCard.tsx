import { memo } from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (productCode: string) => void;
}

/**
 * Product card component - displays product info and add button
 * Memoized to prevent unnecessary re-renders
 */
export const ProductCard = memo(({ product, onAdd }: ProductCardProps) => {
  return (
    <div className="product-card">
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-code">Code: {product.code}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
      <button
        className="btn btn-primary"
        onClick={() => onAdd(product.code)}
      >
        Add to Basket
      </button>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';
