import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { getDirectWhatsAppUrl, getDisplayPhone } from '../utils/whatsapp';

export default function Footer() {
  const email = import.meta.env.VITE_STUDIO_EMAIL || 'hello@kjhandmadehouse.com';
  const location = import.meta.env.VITE_STUDIO_LOCATION || 'Gujarat, India';

  return (
    <footer className="site-footer">
      <div className="container footer-bento">
        <div className="footer-brand-card">
          <h2>KJ Handmade House</h2>
        </div>

        <div className="footer-columns-grid">
          <div className="footer-card">
            <div>
              <p className="footer-card-title">Social Media</p>
              <div className="footer-social-row">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon"
                  aria-label="Instagram"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon"
                  aria-label="Facebook"
                >
                  <Facebook size={17} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon"
                  aria-label="YouTube"
                >
                  <Youtube size={17} />
                </a>
                <a
                  href={getDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={17} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-card">
            <div className="footer-info-block">
              <div>
                <p>
                  <a href={getDirectWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    {getDisplayPhone()}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              </div>
              <div>
                <p>KJ Handmade House Studio</p>
                <p>{location}</p>
              </div>
            </div>
          </div>

          <div className="footer-card">
            <div>
              <div className="footer-links-list">
                <Link to="/policy/privacy">Privacy Policy</Link>
                <Link to="/policy/shipping">Shipping Policy</Link>
                <Link to="/policy/terms">Terms &amp; Conditions</Link>
                <Link to="/policy/refund">Refund Policy</Link>
              </div>
              <p className="footer-copyright">
                &copy; {new Date().getFullYear()} by KJ Handmade House. Handcrafted with love.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
