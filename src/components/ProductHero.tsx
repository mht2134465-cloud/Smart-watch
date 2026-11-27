import { ArrowRight } from 'lucide-react';
import { PRODUCT } from '../data/product';

interface ProductHeroProps {
  onBuyClick: () => void;
}

export function ProductHero({ onBuyClick }: ProductHeroProps) {
  return (
    <section className="hero" aria-labelledby="product-title">
      <div className="container hero-grid">
        <div className="hero-content hero-enter">
          <p className="product-meta-line">{PRODUCT.subtitle}</p>
          <h1 id="product-title" className="hero-title">
            {PRODUCT.name}
          </h1>

          <div className="hero-price-row">
            <span className="hero-price">
              {PRODUCT.currency}
              {PRODUCT.price}
            </span>
            <span className="hero-shipping">Includes magnetic fast charger</span>
          </div>

          <div className="hero-description-group">
            {PRODUCT.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="hero-description">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onBuyClick}
            >
              <span>Buy Now</span>
              <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <a href="#features" className="btn btn-secondary">
              Explore features
            </a>
          </div>
        </div>

        <div className="hero-visual hero-visual-enter">
          <div className="studio-frame">
            <img
              src={PRODUCT.image}
              alt={PRODUCT.imageAlt}
              className="studio-image"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
