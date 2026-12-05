import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  getDirectWhatsAppUrl,
  getDisplayPhone,
  sendContactToWhatsApp,
} from '../utils/whatsapp';

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const email = import.meta.env.VITE_STUDIO_EMAIL || 'hello@kjhandmadehouse.com';
  const location = import.meta.env.VITE_STUDIO_LOCATION || 'Gujarat, India';

  const handleSubmit = (e) => {
    e.preventDefault();
    sendContactToWhatsApp(form);
    setSent(true);
    setForm({ firstName: '', lastName: '', email: '', message: '' });
  };

  return (
    <main className="contact-lavender-section" style={{ minHeight: '75vh' }}>
      <div className="container">
        <div className="contact-section-header">
          <h2>Get in Touch</h2>
          <p>
            Have a question about sizing, yarn colors, or bulk gifting? Reach us
            instantly on WhatsApp.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '32px',
          }}
        >
          <a
            href={getDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-dark"
          >
            <MessageCircle size={17} />
            <span>WhatsApp: {getDisplayPhone()}</span>
          </a>
          <span
            className="btn-pill-outline"
            style={{ backgroundColor: 'var(--cream-100)', cursor: 'default' }}
          >
            <Phone size={15} />
            <span>{getDisplayPhone()}</span>
          </span>
          <a
            href={`mailto:${email}`}
            className="btn-pill-outline"
            style={{ backgroundColor: 'var(--cream-100)' }}
          >
            <Mail size={15} />
            <span>{email}</span>
          </a>
          <span
            className="btn-pill-outline"
            style={{ backgroundColor: 'var(--cream-100)', cursor: 'default' }}
          >
            <MapPin size={15} />
            <span>{location}</span>
          </span>
        </div>

        <div className="contact-form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="contact-first">First name *</label>
                <input
                  id="contact-first"
                  type="text"
                  required
                  className="form-input"
                  value={form.firstName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, firstName: e.target.value }))
                  }
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-last">Last name *</label>
                <input
                  id="contact-last"
                  type="text"
                  required
                  className="form-input"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, lastName: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email or Phone *</label>
              <input
                id="contact-email"
                type="text"
                required
                className="form-input"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Your Message *</label>
              <textarea
                id="contact-message"
                required
                className="form-textarea"
                placeholder="Share your custom order idea, size, or question..."
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
              />
            </div>

            <button
              type="submit"
              className="btn-pill-dark"
              style={{ width: '100%' }}
            >
              <MessageCircle size={17} />
              <span>Send Message on WhatsApp</span>
            </button>

            {sent && (
              <p
                style={{
                  marginTop: '12px',
                  textAlign: 'center',
                  fontSize: '0.85rem',
                  color: 'var(--brown-700)',
                }}
              >
                WhatsApp opened with your inquiry!
              </p>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
