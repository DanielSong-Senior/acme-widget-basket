import type { Product, DeliveryRule } from '../types';
import { createRedWidgetOffer } from '../core/offers';

export const PRODUCTS: Product[] = [
  { code: 'R01', name: 'Red Widget', price: 32.95 },
  { code: 'G01', name: 'Green Widget', price: 24.95 },
  { code: 'B01', name: 'Blue Widget', price: 7.95 },
];

export const DELIVERY_RULES: DeliveryRule[] = [
  { threshold: 90, cost: 0 },
  { threshold: 50, cost: 2.95 },
  { threshold: 0, cost: 4.95 },
];

export const OFFERS = [
  createRedWidgetOffer(32.95),
];
