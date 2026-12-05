import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { PRODUCTS, formatPrice } from '../data/products';
import { sendQuickProductToWhatsApp } from '../utils/whatsapp';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || product?.size || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="shop-page">
        <div className="container" style={{ textAlign: 'center', paddingBlock: '64px' }}>
          <h1 style={{ color: 'var(--brown-700)', marginBottom: '16px' }}>
            Product Not Found
          </h1>
          <Link to="/shop" className="btn-pill-dark">
            Back to Shop All
          </Link>
        </div>
      </main>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <main className="shop-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&rsaquo;</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span>&rsaquo;</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          <div className="product-detail-gallery">
            <LazyImage src={product.image} alt={product.name} eager />
          </div>

          <div className="product-detail-info">
            <span className="product-detail-cat">{product.category}</span>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">{formatPrice(product.price)}</p>
            <p className="product-detail-desc">{product.description}</p>

            <div
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--cream-200)',
                fontSize: '0.86rem',
                color: 'var(--brown-800)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <span>
                <strong>Material:</strong> {product.material}
              </span>
              <span>
                <strong>Color:</strong> {product.color} (custom shades available on WhatsApp)
              </span>
              <span>
                <strong>Care:</strong> Gentle hand wash in cold water, dry flat.
              </span>
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <p
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 500,
                    marginBottom: '8px',
                    color: 'var(--brown-700)',
                  }}
                >
                  Select Size / Option
                </p>
                <div className="size-options-row">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`size-pill ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p
                style={{
                  fontSize: '0.86rem',
                  fontWeight: 500,
                  marginBottom: '8px',
                  color: 'var(--brown-700)',
                }}
              >
                Quantity
              </p>
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            <div className="detail-cta-row">
              <button
                type="button"
                className="btn-pill-dark"
                onClick={() => addToCart(product, selectedSize, quantity)}
              >
                <ShoppingBag size={17} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className="btn-pill-outline"
                onClick={() =>
                  sendQuickProductToWhatsApp(product, selectedSize, quantity)
                }
              >
                <MessageCircle size={17} />
                <span>Order Now on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section style={{ marginTop: '72px' }}>
            <h2
              className="section-heading-center"
              style={{ textAlign: 'left', marginBottom: '26px', fontSize: '1.8rem' }}
            >
              You May Also Love
            </h2>
            <div className="shop-products-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
