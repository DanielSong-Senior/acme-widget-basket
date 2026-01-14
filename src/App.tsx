import { useMemo } from 'react';
import { useBasket } from './hooks/useBasket';
import { PRODUCTS, OFFERS } from './config';
import { ProductCard } from './components/ProductCard';
import { BasketItem } from './components/BasketItem';
import { BasketSummary } from './components/BasketSummary';
import { OffersInfo } from './components/OffersInfo';
import './App.css';

function App() {
  const { items, breakdown, add, remove, clear, getProduct } = useBasket();

  const productCards = useMemo(
    () => PRODUCTS.map(product => (
      <ProductCard key={product.code} product={product} onAdd={add} />
    )),
    [add]
  );

  const basketItems = useMemo(() => {
    return items.map(item => {
      const product = getProduct(item.productCode);
      if (!product) return null;
      
      return (
        <BasketItem
          key={item.productCode}
          item={item}
          product={product}
          onAdd={add}
          onRemove={remove}
        />
      );
    }).filter(Boolean);
  }, [items, getProduct, add, remove]);

  return (
    <div className="app">
      <header className="header">
        <h1>Acme Widget Co</h1>
        <p className="subtitle">Sales System</p>
      </header>

      <main className="main">
        <section className="products-section">
          <h2>Products</h2>
          <div className="products-grid">{productCards}</div>
        </section>

        <section className="basket-section">
          <div className="basket-header">
            <h2>Basket</h2>
            {items.length > 0 && (
              <button className="btn btn-secondary" onClick={clear}>
                Clear Basket
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="empty-basket">
              <p>Your basket is empty</p>
            </div>
          ) : (
            <>
              <div className="basket-items">{basketItems}</div>
              <BasketSummary
                subtotal={breakdown.subtotal}
                discount={breakdown.discount}
                delivery={breakdown.delivery}
                total={breakdown.total}
              />
              <OffersInfo offers={OFFERS} />
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
