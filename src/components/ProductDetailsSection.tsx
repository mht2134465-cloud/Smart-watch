import {
  BatteryCharging,
  Cpu,
  Layers,
  Monitor,
  PackageCheck,
  Watch,
} from 'lucide-react';
import { PRODUCT, type ProductDetailItem } from '../data/product';
import { useScrollReveal } from '../hooks/useScrollReveal';

function DetailIcon({ icon }: { icon: ProductDetailItem['icon'] }) {
  switch (icon) {
    case 'watch':
      return <Watch size={17} strokeWidth={1.55} aria-hidden="true" />;
    case 'layers':
      return <Layers size={17} strokeWidth={1.55} aria-hidden="true" />;
    case 'monitor':
      return <Monitor size={17} strokeWidth={1.55} aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={17} strokeWidth={1.55} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging size={17} strokeWidth={1.55} aria-hidden="true" />;
    case 'package':
      return <PackageCheck size={17} strokeWidth={1.55} aria-hidden="true" />;
  }
}

export function ProductDetailsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="details"
      ref={ref}
      className={`details-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="details-heading"
    >
      <div className="container">
        <div className="details-layout">
          <div className="details-intro reveal-item">
            <div className="details-eyebrow-row">
              <span className="details-rule" aria-hidden="true" />
              <p className="details-eyebrow">Hardware dossier</p>
            </div>
            <h2 id="details-heading" className="section-title">
              Detailed Product Information
            </h2>
            <p className="section-subtitle">
              Every material, sensor, and ergonomic proportion of the {PRODUCT.name} is balanced
              for effortless daily wear.
            </p>
            <div className="details-monograph-mark" aria-hidden="true">
              <span>{PRODUCT.brand}</span>
              <span>{PRODUCT.name}</span>
            </div>
          </div>

          <div className="details-dossier reveal-item">
            <div className="details-grid">
              {PRODUCT.details.map((item, idx) => (
                <article
                  key={item.id}
                  className="detail-card reveal-item"
                  style={{ transitionDelay: `${Math.min(idx * 55, 275)}ms` }}
                >
                  <div className="detail-card-header">
                    <span className="detail-label">{item.label}</span>
                    <div className="detail-icon-box">
                      <DetailIcon icon={item.icon} />
                    </div>
                  </div>
                  <h3 className="detail-title">{item.title}</h3>
                  <p className="detail-summary">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
