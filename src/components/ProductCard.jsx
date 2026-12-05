import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[0] || product.size, 1);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-img-box">
        <LazyImage src={product.image} alt={product.name} />
        <button
          type="button"
          className="product-card-quick-add"
          onClick={handleQuickAdd}
        >
          + Add to Cart
        </button>
      </div>
      <div>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-price">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
