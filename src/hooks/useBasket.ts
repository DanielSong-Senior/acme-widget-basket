import { useState, useCallback, useMemo } from 'react';
import { Basket } from '../core/Basket';
import { PRODUCTS, DELIVERY_RULES, OFFERS } from '../config';
import type { Product } from '../types';

/**
 * Custom hook for basket management with performance optimizations
 */
export function useBasket() {
  const [basket] = useState(() => new Basket(PRODUCTS, DELIVERY_RULES, OFFERS));
  const [items, setItems] = useState(basket.getItems());
  const [breakdown, setBreakdown] = useState(basket.getBreakdown());

  const updateBasket = useCallback(() => {
    setItems([...basket.getItems()]);
    setBreakdown(basket.getBreakdown());
  }, [basket]);

  const add = useCallback((productCode: string) => {
    basket.add(productCode);
    updateBasket();
  }, [basket, updateBasket]);

  const remove = useCallback((productCode: string) => {
    basket.remove(productCode);
    updateBasket();
  }, [basket, updateBasket]);

  const clear = useCallback(() => {
    basket.clear();
    updateBasket();
  }, [basket, updateBasket]);

  // Memoize product lookup map for O(1) access
  const productMap = useMemo(() => {
    return new Map(PRODUCTS.map(p => [p.code, p]));
  }, []);

  const getProduct = useCallback((code: string): Product | undefined => {
    return productMap.get(code);
  }, [productMap]);

  return {
    items,
    breakdown,
    add,
    remove,
    clear,
    getProduct,
  };
}
