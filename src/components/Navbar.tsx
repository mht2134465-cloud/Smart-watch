import { PRODUCT } from '../data/product';

interface NavbarProps {
  onBuyClick: () => void;
}

export function Navbar({ onBuyClick }: NavbarProps) {
  return (
    <header className="site-header">
      <div className="corner-master-aura" aria-hidden="true">
        <svg viewBox="0 0 140 140" className="corner-aura-svg">
          <circle
            cx="70"
            cy="70"
            r="64"
            className="corner-aura-ring corner-aura-ring-outer"
          />
          <circle
            cx="70"
            cy="70"
            r="48"
            className="corner-aura-ring corner-aura-ring-inner"
          />
        </svg>
      </div>

      <div className="container header-inner">
        <a href="#" className="brand-mark" aria-label={PRODUCT.brand}>
          <span className="brand-chronometer" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="chrono-svg">
              <g className="chrono-outer-ring">
                <circle cx="18" cy="18" r="15.5" className="chrono-track" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  className="chrono-ticks"
                />
              </g>
              <g className="chrono-inner-ring">
                <circle cx="18" cy="18" r="10.5" className="chrono-arc" />
              </g>
              <g className="chrono-sweep-hand">
                <line x1="18" y1="18" x2="18" y2="6.5" className="chrono-hand-line" />
              </g>
              <circle cx="18" cy="18" r="3.4" className="chrono-jewel-halo" />
              <circle cx="18" cy="18" r="2.2" className="chrono-jewel-core" />
            </svg>
          </span>
          <span>{PRODUCT.brand}</span>
        </a>

        <nav className="header-actions" aria-label="Primary navigation">
          <a href="#features" className="nav-link">
            Features
          </a>
          <a href="#details" className="nav-link">
            Details
          </a>
          <span className="nav-divider" aria-hidden="true" />
          <button
            type="button"
            className="btn btn-nav-luxury"
            onClick={onBuyClick}
          >
            <span>Buy Now</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
