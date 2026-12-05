import { Link, useParams } from 'react-router-dom';

const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'KJ Handmade House respects your privacy. This website does not require user accounts, logins, or online payment card storage.',
      'Your cart is saved locally in your browser for convenience. When you choose to place an order or send an inquiry, your message is sent directly by you via WhatsApp.',
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    body: [
      'Every piece at KJ Handmade House is handcrafted with care. Ready-to-ship items dispatch within 2–3 business days.',
      'Made-to-order and custom color/size crochet pieces typically take 5–10 business days to craft before dispatch. Exact timelines and shipping charges are confirmed on WhatsApp.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Because every crochet piece is handmade, slight natural variations in stitch tension and yarn dye lots are part of its unique artisan character.',
      'Orders are confirmed once details and payment are finalized via our official WhatsApp number.',
    ],
  },
  refund: {
    title: 'Refund & Exchange Policy',
    body: [
      'If your order arrives damaged or incorrect, please message us on WhatsApp within 48 hours of delivery with photos so we can make it right.',
      'Custom-sized or personalized color orders are crafted specifically for you and are non-returnable unless defective.',
    ],
  },
};

export default function PolicyPage() {
  const { type } = useParams();
  const policy = POLICY_CONTENT[type] || POLICY_CONTENT.privacy;

  return (
    <main className="shop-page">
      <div className="container" style={{ maxWidth: '820px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&rsaquo;</span>
          <span>{policy.title}</span>
        </nav>

        <div className="checkout-card">
          <h1
            style={{
              fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
              fontWeight: 400,
              color: 'var(--brown-700)',
              marginBottom: '18px',
            }}
          >
            {policy.title}
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: 'var(--text-muted)', lineHeight: 1.65 }}>
            {policy.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div style={{ marginTop: '26px' }}>
            <Link to="/shop" className="btn-pill-dark">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
