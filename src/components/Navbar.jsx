import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getDirectWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const { totalCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="navbar-outer">
      <header className="navbar">
        <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMobile}>
          KJ Handmade House
        </Link>

        <div className="navbar-right">
          <nav className="navbar-links" aria-label="Primary navigation">
            <NavLink
              to="/shop"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            >
              Shop All
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            >
              Contact
            </NavLink>
          </nav>

          <div className="navbar-actions">
            <a
              href={getDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-whatsapp-pill"
              title="Chat with us on WhatsApp"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>

            <Link
              to="/cart"
              className="cart-trigger"
              onClick={closeMobile}
              aria-label={`View shopping cart with ${totalCount} items`}
            >
              <ShoppingBag size={20} />
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <NavLink to="/shop" className="navbar-link" onClick={closeMobile}>
          Shop All
        </NavLink>
        <NavLink to="/about" className="navbar-link" onClick={closeMobile}>
          About
        </NavLink>
        <NavLink to="/contact" className="navbar-link" onClick={closeMobile}>
          Contact
        </NavLink>
        <NavLink to="/cart" className="navbar-link" onClick={closeMobile}>
          Cart ({totalCount})
        </NavLink>
        <NavLink to="/checkout" className="navbar-link" onClick={closeMobile}>
          Checkout
        </NavLink>
        <a
          href={getDirectWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-whatsapp-pill"
          style={{ width: 'fit-content' }}
          onClick={closeMobile}
        >
          <MessageCircle size={15} />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
      </header>
    </div>
  );
}
