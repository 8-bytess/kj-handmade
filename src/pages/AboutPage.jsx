import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import { getDirectWhatsAppUrl } from '../utils/whatsapp';

export default function AboutPage() {
  return (
    <main>
      <section className="lavender-bento-section" style={{ paddingBlock: '36px 56px' }}>
        <div className="container bento-stack">
          <div className="bento-dark-header-card">
            <p className="bento-eyebrow">Our Story</p>
            <h2>About KJ Handmade House</h2>
          </div>

          <div className="bento-cream-story-card">
            <p className="bento-eyebrow">Crafted Stitch by Stitch</p>
            <p>
              KJ Handmade House began with a single crochet hook, a love for soft
              natural yarns, and a desire to create heirloom-quality pieces that
              feel personal. From newborn baby dresses and cozy booties to
              floral ponchos, bandanas, and custom gifts, every piece is
              handcrafted to order—never mass-produced.
            </p>
          </div>

          <div className="bento-two-col-images">
            <div className="bento-photo-card">
              <LazyImage
                src="/products/yellow-daisy-baby-blanket.jpg"
                alt="Yellow daisy handmade crochet baby blanket"
              />
            </div>
            <div className="bento-photo-card">
              <LazyImage
                src="/products/emerald-polka-baby-dress.jpg"
                alt="Emerald polka dot crochet baby dress and cardigan"
              />
            </div>
          </div>

          <div
            className="bento-cream-story-card"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <p className="bento-eyebrow">Custom Orders &amp; Gifting</p>
              <p style={{ fontSize: '1.15rem' }}>
                Want a custom color palette, baby size, or matching gift set?
                Chat with us directly on WhatsApp—no account needed.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn-pill-dark">
                Shop Collection
              </Link>
              <a
                href={getDirectWhatsAppUrl(
                  'Hi KJ Handmade House! I would love to discuss a custom crochet order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
