import type { Offer, BasketItem } from '../types';

/**
 * Create the "buy one red widget, get the second half price" offer
 */
export function createRedWidgetOffer(redWidgetPrice: number): Offer {
  return {
    productCode: 'R01',
    description: 'Buy one red widget, get the second half price',
    apply: (items: BasketItem[]): number => {
      const redWidgetItem = items.find(item => item.productCode === 'R01');
      if (!redWidgetItem || redWidgetItem.quantity < 2) {
        return 0;
      }

      const discountedCount = Math.floor(redWidgetItem.quantity / 2);
      const discountPerItem = redWidgetPrice * 0.5;
      const totalDiscount = discountedCount * discountPerItem;
      
      return Math.round(totalDiscount * 100) / 100;
    },
  };
}
