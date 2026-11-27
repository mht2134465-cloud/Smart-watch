import { BatteryCharging, HeartPulse, ShieldCheck } from 'lucide-react';
import { PRODUCT, type ProductFeature } from '../data/product';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FeatureIcon({ icon }: { icon: ProductFeature['icon'] }) {
  switch (icon) {
    case 'battery':
      return <BatteryCharging size={18} strokeWidth={1.6} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse size={18} strokeWidth={1.6} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={18} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="features"
      ref={ref}
      className={`features-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header reveal-item">
          <h2 id="features-heading" className="section-title">
            Engineered for daily clarity
          </h2>
          <p className="section-subtitle">
            Precision hardware standards designed to keep essential telemetry effortless and uninterrupted.
          </p>
        </div>

        <div className="features-grid">
          {PRODUCT.features.map((feature, idx) => (
            <article
              key={feature.id}
              className={`feature-card feature-card--${feature.theme} reveal-item`}
              style={{ transitionDelay: `${idx * 85}ms` }}
            >
              <div className={`feature-media feature-media--${feature.theme}`}>
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="feature-image"
                  loading="lazy"
                />
              </div>

              <div className="feature-body">
                <div className="feature-card-top">
                  <div className="feature-icon-box">
                    <FeatureIcon icon={feature.icon} />
                  </div>
                  <span className="feature-index">{feature.index}</span>
                </div>
                <h3 className="feature-name">{feature.name}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
