import { useCallback, useState } from 'react';
import { FeaturesSection } from './components/FeaturesSection';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { ProductDetailsSection } from './components/ProductDetailsSection';
import { ProductHero } from './components/ProductHero';
import { PRODUCT } from './data/product';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const { ref: footerRef, isVisible: isFooterVisible } = useScrollReveal<HTMLElement>();

  const openOrderModal = useCallback(() => setIsOrderOpen(true), []);
  const closeOrderModal = useCallback(() => setIsOrderOpen(false), []);
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="page-shell">
      <Navbar onBuyClick={openOrderModal} />

      <main>
        <ProductHero onBuyClick={openOrderModal} />
        <FeaturesSection />
        <ProductDetailsSection />
      </main>

      <footer
        ref={footerRef}
        className={`site-footer ${isFooterVisible ? 'is-visible' : ''}`}
      >
        <div className="container footer-inner">
          <span>
            {PRODUCT.brand} · {PRODUCT.name}
          </span>
          <button
            type="button"
            className="signature-btn reveal-item"
            onClick={scrollToTop}
          >
            Made By &quot;MH MEHEDI&quot;
          </button>
          <span>2-year hardware warranty · Free express shipping</span>
        </div>
      </footer>

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
    </div>
  );
}

export default App;
