import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import { getDisplayPhone, sendOrderToWhatsApp } from '../utils/whatsapp';

export default function CheckoutPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [orderSent, setOrderSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    sendOrderToWhatsApp(items, subtotal, customer);
    setOrderSent(true);
  };

  return (
    <main className="shop-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&rsaquo;</span>
          <Link to="/shop">Shop All</Link>
          <span>&rsaquo;</span>
          <span>WhatsApp Checkout</span>
        </nav>

        <h1
          style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            fontWeight: 400,
            color: 'var(--brown-700)',
            letterSpacing: '-0.02em',
            marginBottom: '24px',
          }}
        >
          Checkout via WhatsApp
        </h1>

        {items.length === 0 ? (
          <div
            className="checkout-card"
            style={{ textAlign: 'center', paddingBlock: '56px' }}
          >
            <ShoppingBag
              size={44}
              style={{ margin: '0 auto 14px', color: 'var(--text-muted)', opacity: 0.5 }}
            />
            <h2
              style={{
                fontSize: '1.3rem',
                fontWeight: 500,
                color: 'var(--brown-700)',
                marginBottom: '10px',
              }}
            >
              Your cart is currently empty
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '22px' }}>
              Add your favorite handmade crochet pieces to send an order on WhatsApp.
            </p>
            <Link to="/shop" className="btn-pill-dark">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="checkout-grid">
            {/* LEFT: CUSTOMER DELIVERY DETAILS */}
            <div className="checkout-card">
              <h2
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 500,
                  color: 'var(--brown-700)',
                  marginBottom: '6px',
                }}
              >
                Delivery &amp; Contact Details
              </h2>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--text-muted)',
                  marginBottom: '22px',
                }}
              >
                No account or login needed. Submitting sends your order directly to our
                WhatsApp ({getDisplayPhone()}) for confirmation.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="checkout-name">Full Name *</label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Your name"
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="checkout-phone">WhatsApp / Phone Number *</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      className="form-input"
                      placeholder="e.g. 98765 43210"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer((p) => ({ ...p, phone: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="checkout-address">Delivery Address *</label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    className="form-input"
                    placeholder="House / Flat No., Street, Landmark"
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer((p) => ({ ...p, address: e.target.value }))
                    }
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="checkout-city">City / State *</label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. Ahmedabad, Gujarat"
                      value={customer.city}
                      onChange={(e) =>
                        setCustomer((p) => ({ ...p, city: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="checkout-pincode">Pincode</label>
                    <input
                      id="checkout-pincode"
                      type="text"
                      className="form-input"
                      placeholder="e.g. 380001"
                      value={customer.pincode}
                      onChange={(e) =>
                        setCustomer((p) => ({ ...p, pincode: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="checkout-notes">
                    Custom Color / Size / Gift Notes (Optional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    className="form-textarea"
                    placeholder="Any color preferences, baby age, or gift message..."
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer((p) => ({ ...p, notes: e.target.value }))
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="btn-pill-dark"
                  style={{ width: '100%', paddingBlock: '13px', fontSize: '0.96rem' }}
                >
                  <MessageCircle size={18} />
                  <span>Send Order to WhatsApp</span>
                </button>

                {orderSent && (
                  <div
                    style={{
                      marginTop: '14px',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--lavender-200)',
                      color: 'var(--brown-900)',
                      fontSize: '0.86rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span>WhatsApp opened with your order!</span>
                    <button
                      type="button"
                      onClick={clearCart}
                      style={{ textDecoration: 'underline', fontWeight: 500 }}
                    >
                      Clear Cart
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* RIGHT: ORDER SUMMARY */}
            <div className="checkout-card">
              <h2
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 500,
                  color: 'var(--brown-700)',
                  marginBottom: '18px',
                }}
              >
                Order Summary ({items.length})
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="cart-item-row">
                    <LazyImage
                      src={item.image}
                      alt={item.name}
                      wrapperClassName="cart-item-img"
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '8px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            color: 'var(--brown-700)',
                          }}
                        >
                          {item.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.size)}
                          aria-label={`Remove ${item.name}`}
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Option: {item.size}
                      </span>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '6px',
                        }}
                      >
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.size, -1)}
                            style={{ padding: '4px 9px' }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: '0.82rem', minWidth: '22px' }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.size, 1)}
                            style={{ padding: '4px 9px' }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.94rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                  <span>Confirmed on WhatsApp</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    fontSize: '1.08rem',
                    color: 'var(--brown-700)',
                    paddingTop: '10px',
                    borderTop: '1px solid rgba(84, 43, 26, 0.14)',
                  }}
                >
                  <span>Estimated Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
