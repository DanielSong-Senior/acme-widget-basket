# Acme Widget Co - Sales System

A proof of concept shopping basket system built with TypeScript and React.

## How It Works

The basket system calculates totals by:
1. **Adding products** via `basket.add(productCode)`
2. **Applying offers** (e.g., "buy one red widget, get the second half price")
3. **Calculating delivery** based on order value after discounts:
   - Under $50: $4.95
   - $50-$89.99: $2.95
   - $90+: Free
4. **Returning total** via `basket.total()`

## Quick Start

```bash
npm install
npm run dev
npm run test
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── App.tsx              # Main application component
├── core/
│   ├── Basket.ts        # Core basket logic (⭐ main business logic)
│   └── offers.ts        # Offer implementations
├── hooks/
│   └── useBasket.ts     # React hook for basket state
├── components/          # UI components (ProductCard, BasketItem, etc.)
├── config/              # Products, delivery rules, offers
├── types/               # TypeScript definitions
└── tests/               # Unit tests
```

## Key Files to Review

### `src/core/Basket.ts` ⭐
The heart of the system. Implements:
- `add(productCode)` - Add products
- `total()` - Calculate total with offers and delivery
- `getBreakdown()` - Get detailed cost breakdown
- Uses `Map` for O(1) product lookups

### `src/core/offers.ts`
Extensible offer system. Currently implements the red widget half-price offer.

### `src/hooks/useBasket.ts`
Custom React hook with performance optimizations:
- Memoized callbacks (`useCallback`)
- Cached product lookups (`useMemo`)
- Clean API for components

### `src/components/`
All components use `React.memo` for performance. Each component has a single responsibility.

## Test Cases

All tests pass ✅

| Products | Expected Total |
|----------|----------------|
| B01, G01 | $37.85 |
| R01, R01 | $54.37 |
| R01, G01 | $60.85 |
| B01, B01, R01, R01, R01 | $98.27 |

Run tests: `npm test`

## Assumptions

1. **Discount rounding**: Discounts rounded to 2 decimal places before application
2. **Offer logic**: Every 2nd red widget gets 50% off (2nd, 4th, 6th, etc.)
3. **Delivery calculation**: Based on order value **after** discounts are applied
4. **Product codes**: Case-sensitive (R01, G01, B01)

## Technical Highlights

- **TypeScript** for type safety
- **Performance**: React.memo, useCallback, useMemo optimizations
- **Clean architecture**: Separated business logic (`core/`) from UI (`components/`)
- **Extensible**: Easy to add products, offers, or delivery rules
- **Tested**: Unit tests for all calculation logic
