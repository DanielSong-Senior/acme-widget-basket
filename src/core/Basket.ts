import type { Product, DeliveryRule, Offer, BasketItem } from '../types';

/**
 * Shopping basket implementation
 * 
 * Handles adding products, calculating totals with offers and delivery charges
 */
export class Basket {
  private items: Map<string, number> = new Map();
  private products: Map<string, Product>;
  private deliveryRules: DeliveryRule[];
  private offers: Offer[];

  constructor(
    products: Product[],
    deliveryRules: DeliveryRule[],
    offers: Offer[]
  ) {
    this.products = new Map(products.map(p => [p.code, p]));
    this.deliveryRules = [...deliveryRules].sort((a, b) => b.threshold - a.threshold);
    this.offers = offers;
  }

  /**
   * Add a product to the basket
   */
  add(productCode: string): void {
    if (!this.products.has(productCode)) {
      throw new Error(`Product with code "${productCode}" not found`);
    }
    this.items.set(productCode, (this.items.get(productCode) || 0) + 1);
  }

  /**
   * Calculate the total cost of the basket including offers and delivery
   */
  total(): number {
    const breakdown = this.getBreakdown();
    return breakdown.total;
  }

  /**
   * Get detailed breakdown of basket costs
   */
  getBreakdown() {
    const basketItems = this.getBasketItems();
    const subtotal = this.calculateSubtotal();
    const discount = this.calculateDiscount(basketItems);
    const orderValue = subtotal - discount;
    const delivery = this.calculateDelivery(orderValue);
    const total = Math.round((orderValue + delivery) * 100) / 100;

    return { subtotal, discount, delivery, total };
  }

  /**
   * Get current basket items
   */
  getItems(): BasketItem[] {
    return Array.from(this.items.entries()).map(([productCode, quantity]) => ({
      productCode,
      quantity,
    }));
  }

  /**
   * Clear all items from the basket
   */
  clear(): void {
    this.items.clear();
  }

  /**
   * Remove a product from the basket
   */
  remove(productCode: string): void {
    const quantity = this.items.get(productCode) || 0;
    if (quantity > 1) {
      this.items.set(productCode, quantity - 1);
    } else {
      this.items.delete(productCode);
    }
  }

  private getBasketItems(): BasketItem[] {
    return Array.from(this.items.entries()).map(([productCode, quantity]) => ({
      productCode,
      quantity,
    }));
  }

  private calculateSubtotal(): number {
    let subtotal = 0;
    for (const [productCode, quantity] of this.items.entries()) {
      const product = this.products.get(productCode);
      if (product) {
        subtotal += product.price * quantity;
      }
    }
    return subtotal;
  }

  private calculateDiscount(basketItems: BasketItem[]): number {
    let totalDiscount = 0;
    for (const offer of this.offers) {
      totalDiscount += offer.apply(basketItems);
    }
    return totalDiscount;
  }

  private calculateDelivery(orderValue: number): number {
    for (const rule of this.deliveryRules) {
      if (orderValue > rule.threshold) {
        return rule.cost;
      }
    }
    return this.deliveryRules[this.deliveryRules.length - 1]?.cost || 0;
  }
}
