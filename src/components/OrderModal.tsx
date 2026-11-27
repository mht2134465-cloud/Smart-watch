import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { PRODUCT } from '../data/product';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface ConfirmedOrder {
  orderNumber: string;
  quantity: number;
  total: number;
  customer: FormState;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
};

export function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const handleResetAndClose = useCallback(() => {
    setConfirmed(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setQuantity(1);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleResetAndClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, handleResetAndClose]);

  if (!isOpen) return null;

  const totalPrice = PRODUCT.price * quantity;

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (!form.address.trim()) {
      nextErrors.address = 'Please enter your shipping address';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city';
    }
    if (!form.postalCode.trim()) {
      nextErrors.postalCode = 'Please enter your postal code';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const randomRef = Math.floor(100000 + Math.random() * 900000);
    setConfirmed({
      orderNumber: `VS-${randomRef}`,
      quantity,
      total: totalPrice,
      customer: { ...form },
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleResetAndClose();
        }
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
      >
        <div className="modal-header">
          <h2 id="order-modal-title" className="modal-title">
            {confirmed ? 'Order confirmed' : `Order ${PRODUCT.name}`}
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close order dialog"
            onClick={handleResetAndClose}
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="confirmation-box">
            <div className="confirmation-badge" aria-hidden="true">
              <Check size={22} strokeWidth={2} />
            </div>
            <div>
              <p className="confirmation-ref">Reference {confirmed.orderNumber}</p>
              <p className="confirmation-lead">
                Thank you, {confirmed.customer.fullName}. Your order summary has been prepared for{' '}
                <strong>{confirmed.customer.email}</strong>.
              </p>
            </div>

            <div className="confirmation-details">
              <div className="detail-row">
                <span>Product</span>
                <span>
                  {PRODUCT.name} × {confirmed.quantity}
                </span>
              </div>
              <div className="detail-row">
                <span>Ship to</span>
                <span>
                  {confirmed.customer.address}, {confirmed.customer.city}{' '}
                  {confirmed.customer.postalCode}
                </span>
              </div>
              <div className="detail-row">
                <span>Total</span>
                <span className="order-summary-total">
                  {PRODUCT.currency}
                  {confirmed.total}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={handleResetAndClose}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="order-summary-strip">
              <img
                src={PRODUCT.image}
                alt={PRODUCT.name}
                className="order-thumb"
              />
              <div className="order-summary-info">
                <p className="order-summary-name">{PRODUCT.name}</p>
                <p className="order-summary-sub">42mm Brushed Titanium · Mist Strap</p>
              </div>
              <span className="order-summary-total">
                {PRODUCT.currency}
                {totalPrice}
              </span>
            </div>

            <form className="form-stack" onSubmit={handleSubmit} noValidate>
              <div className="qty-row">
                <span className="field-label">Quantity</span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase quantity"
                    disabled={quantity >= 5}
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                  >
                    <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="order-full-name">
                  Full name
                </label>
                <input
                  id="order-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  className={`field-input ${errors.fullName ? 'field-input-error' : ''}`}
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                />
                {errors.fullName && <p className="field-error">{errors.fullName}</p>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="order-email">
                  Email address
                </label>
                <input
                  id="order-email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  className={`field-input ${errors.email ? 'field-input-error' : ''}`}
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="order-address">
                  Shipping address
                </label>
                <input
                  id="order-address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="742 Evergreen Terrace"
                  className={`field-input ${errors.address ? 'field-input-error' : ''}`}
                  value={form.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                />
                {errors.address && <p className="field-error">{errors.address}</p>}
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="order-city">
                    City
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="San Francisco"
                    className={`field-input ${errors.city ? 'field-input-error' : ''}`}
                    value={form.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                  />
                  {errors.city && <p className="field-error">{errors.city}</p>}
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="order-postal">
                    Postal code
                  </label>
                  <input
                    id="order-postal"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="94107"
                    className={`field-input ${errors.postalCode ? 'field-input-error' : ''}`}
                    value={form.postalCode}
                    onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                  />
                  {errors.postalCode && <p className="field-error">{errors.postalCode}</p>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Place Order · {PRODUCT.currency}
                {totalPrice}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
