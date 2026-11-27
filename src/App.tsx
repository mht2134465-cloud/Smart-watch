import { useCallback, useState } from 'react';
import { FeaturesSection } from './components/FeaturesSection';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { ProductDetailsSection } from './components/ProductDetailsSection';
import { ProductHero } from './components/ProductHero';
import { PRODUCT } from './data/product';

export function App() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const openOrderModal = useCallback(() => setIsOrderOpen(true), []);
  const closeOrderModal = useCallback(() => setIsOrderOpen(false), []);

  return (
    <div className="page-shell">
      <Navbar onBuyClick={openOrderModal} />

      <main>
        <ProductHero onBuyClick={openOrderModal} />
        <FeaturesSection />
        <ProductDetailsSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {PRODUCT.brand} · {PRODUCT.name}
          </span>
          <span>2-year hardware warranty · Free express shipping</span>
        </div>
      </footer>

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
    </div>
  );
}

export default App;
