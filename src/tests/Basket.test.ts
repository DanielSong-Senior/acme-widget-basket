import { describe, it, expect } from 'vitest';
import { Basket } from '../core/Basket';
import { PRODUCTS, DELIVERY_RULES, OFFERS } from '../config';

describe('Basket', () => {
  it('should calculate total for B01, G01 correctly', () => {
    const basket = new Basket(PRODUCTS, DELIVERY_RULES, OFFERS);
    basket.add('B01');
    basket.add('G01');
    expect(basket.total()).toBe(37.85);
  });

  it('should calculate total for R01, R01 correctly', () => {
    const basket = new Basket(PRODUCTS, DELIVERY_RULES, OFFERS);
    basket.add('R01');
    basket.add('R01');
    expect(basket.total()).toBe(54.37);
  });

  it('should calculate total for R01, G01 correctly', () => {
    const basket = new Basket(PRODUCTS, DELIVERY_RULES, OFFERS);
    basket.add('R01');
    basket.add('G01');
    expect(basket.total()).toBe(60.85);
  });

  it('should calculate total for B01, B01, R01, R01, R01 correctly', () => {
    const basket = new Basket(PRODUCTS, DELIVERY_RULES, OFFERS);
    basket.add('B01');
    basket.add('B01');
    basket.add('R01');
    basket.add('R01');
    basket.add('R01');
    expect(basket.total()).toBe(98.27);
  });
});
