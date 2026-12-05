import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import LazyImage from '../components/LazyImage';
import { formatPrice } from '../data/products';

export default function CartPage() {
  const { items, totalCount, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <main className="shop-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&rsaquo;</span>
          <span>Shopping Cart</span>
        </nav>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '26px',
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              fontWeight: 400,
              color: 'var(--brown-700)',
              letterSpacing: '-0.02em',
            }}
          >
            Your Shopping Cart ({totalCount})
          </h1>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              style={{
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
                textDecoration: 'underline',
              }}
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div
            className="checkout-card"
            style={{ textAlign: 'center', paddingBlock: '64px' }}
          >
            <ShoppingBag
              size={46}
              style={{
                margin: '0 auto 14px',
                color: 'var(--text-muted)',
                opacity: 0.45,
              }}
            />
            <h2
              style={{
                fontSize: '1.35rem',
                fontWeight: 500,
                color: 'var(--brown-700)',
                marginBottom: '10px',
              }}
            >
              Your handmade cart is empty
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Explore our crocheted baby outfits, booties, blankets, and wearables.
            </p>
            <Link to="/shop" className="btn-pill-dark">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="checkout-grid">
            {/* LEFT: CART ITEMS LIST */}
            <div className="checkout-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px 1fr',
                    gap: '16px',
                    paddingBottom: '18px',
                    borderBottom: '1px solid rgba(84, 43, 26, 0.12)',
                    alignItems: 'center',
                  }}
                >
                  <Link to={`/product/${item.id}`}>
                    <LazyImage
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '96px',
                        height: '96px',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    />
                  </Link>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '10px',
                      }}
                    >
                      <Link
                        to={`/product/${item.id}`}
                        style={{
                          fontSize: '1rem',
                          fontWeight: 500,
                          color: 'var(--brown-700)',
                          lineHeight: 1.3,
                        }}
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--text-muted)', padding: '4px' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      Option: {item.size} &middot; {formatPrice(item.price)} each
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '6px',
                      }}
                    >
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          aria-label="Decrease quantity"
                          style={{ padding: '6px 12px' }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '0.9rem', minWidth: '28px' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          aria-label="Increase quantity"
                          style={{ padding: '6px 12px' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: '1rem',
                          color: 'var(--brown-800)',
                        }}
                      >
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div>
                <Link
                  to="/shop"
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--brown-700)',
                    textDecoration: 'underline',
                  }}
                >
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>

            {/* RIGHT: ORDER SUMMARY */}
            <div className="checkout-card">
              <h2
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 500,
                  color: 'var(--brown-700)',
                  marginBottom: '18px',
                }}
              >
                Order Summary
              </h2>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  fontSize: '0.95rem',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>
                    Items ({totalCount})
                  </span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                  <span>Calculated on WhatsApp</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    fontSize: '1.12rem',
                    color: 'var(--brown-700)',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(84, 43, 26, 0.14)',
                  }}
                >
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>

              <p
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  marginBottom: '18px',
                  lineHeight: 1.5,
                }}
              >
                No account or login required. Proceed to enter your delivery
                details and send your order directly on WhatsApp.
              </p>

              <Link
                to="/checkout"
                className="btn-pill-dark"
                style={{ width: '100%', paddingBlock: '13px', fontSize: '0.95rem' }}
              >
                <MessageCircle size={17} />
                <span>Proceed to WhatsApp Checkout</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
