/**
 * Product definition
 */
export interface Product {
  code: string;
  name: string;
  price: number;
}

/**
 * Delivery charge rule
 */
export interface DeliveryRule {
  threshold: number; // Minimum order value (exclusive)
  cost: number; // Delivery cost for orders above this threshold
}

/**
 * Offer type definition
 */
export interface Offer {
  productCode: string;
  description: string;
  apply: (items: BasketItem[]) => number; // Returns discount amount
}

/**
 * Item in the basket
 */
export interface BasketItem {
  productCode: string;
  quantity: number;
}
