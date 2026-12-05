import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Baby,
  Footprints,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import LazyImage from '../components/LazyImage';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { sendContactToWhatsApp } from '../utils/whatsapp';

const DISCOVER_ITEMS = [
  {
    num: '01',
    title: 'Baby Dresses & Sets',
    category: 'Baby Dresses & Sets',
    icon: Baby,
    desc: 'Heirloom pinafores, daisy sets, and festive ensembles stitched with ultra-soft, baby-safe cotton yarn.',
  },
  {
    num: '02',
    title: 'Booties & Footwear',
    category: 'Booties & Footwear',
    icon: Footprints,
    desc: 'Cozy Mary-Jane clogs, ribbed booties, and playful character knitwear to keep tiny toes warm.',
  },
  {
    num: '03',
    title: 'Blankets & Decor',
    category: 'Blankets & Decor',
    icon: Sparkles,
    desc: 'Handcrafted floral baby blankets and tactile crochet accents that bring warmth to every nursery and room.',
  },
  {
    num: '04',
    title: 'Bags & Wearables',
    category: 'Wearables & Ponchos',
    icon: ShoppingBag,
    desc: 'Boho ponchos, floral crossbody bags, hair bandanas, and custom-sized crochet pieces made to order.',
  },
];

export default function HomePage() {
  const mainRef = useRef(null);
  const ourProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-banner-img', {
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-banner-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.products-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.products-carousel-section',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.bento-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.lavender-bento-section',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.discover-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.discover-section',
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.contact-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.contact-lavender-section',
          start: 'top 80%',
          once: true,
        },
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    sendContactToWhatsApp(contactForm);
    setSubmitted(true);
    setContactForm({ firstName: '', lastName: '', email: '', message: '' });
  };

  return (
    <main ref={mainRef}>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-header-row">
            <h1 className="hero-title hero-anim">
              Handmade Crochet
              <br />
              With Love
            </h1>
            <div className="hero-aside hero-anim">
              <p>
                Handcrafted Crochet
                <br />
                Pieces for Cozy,
                <br />
                Everyday Living
              </p>
              <Link to="/shop" className="btn-pill-dark">
                Explore
              </Link>
            </div>
          </div>

          <div className="hero-banner-wrap hero-anim">
            <LazyImage
              src="/products/hero-image.png"
              alt="Handcrafted macrame and crochet wall hanging in warm sunlight"
              className="hero-banner-img"
              eager
            />
          </div>
        </div>
      </section>

      {/* OUR PRODUCTS */}
      <section className="products-carousel-section">
        <div className="container">
          <h2 className="section-heading-center products-reveal">Our Products</h2>

          <div className="carousel-track products-reveal">
            {ourProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div
            className="products-reveal"
            style={{ display: 'flex', justifyContent: 'center', marginTop: '36px' }}
          >
            <Link to="/shop" className="btn-pill-dark">
              Shop All
            </Link>
          </div>
        </div>
      </section>

      {/* MEET THE ARTIST (LAVENDER BENTO) */}
      <section className="lavender-bento-section">
        <div className="container bento-stack">
          <div className="bento-dark-header-card bento-reveal">
            <p className="bento-eyebrow">Artisan Studio</p>
            <h2>Meet the Artist</h2>
          </div>

          <div className="bento-cream-story-card bento-reveal">
            <p className="bento-eyebrow">Craftsmanship Tale</p>
            <p>
              Discover the artistry of KJ Handmade House, a boutique crochet
              studio known for intricate baby outfits, cozy booties, daisy
              blankets, and custom wearable pieces. With a commitment to
              skin-friendly yarns and slow handmade craft, every stitch is
              created with warmth, patience, and timeless charm.
            </p>
          </div>

          <div className="bento-two-col-images">
            <div className="bento-photo-card bento-reveal">
              <LazyImage
                src="/products/cream-daisy-dress-hat-bag.jpg"
                alt="Handcrafted cream crochet baby dress, hat and mini bag"
              />
            </div>
            <div className="bento-photo-card bento-reveal">
              <LazyImage
                src="/products/terracotta-daisy-set.jpg"
                alt="Terracotta daisy crochet halter top, shorts and bucket hat"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DISCOVER SECTION (DARK BROWN) */}
      <section className="discover-section">
        <div className="container">
          <div className="discover-header discover-reveal">
            <p className="bento-eyebrow">Artisanal Creations</p>
            <h2>Discover</h2>
          </div>

          <div className="discover-grid">
            <div className="discover-cards-col">
              {DISCOVER_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.num}
                    to={`/shop?category=${encodeURIComponent(item.category)}`}
                    className="discover-item-card discover-reveal"
                  >
                    <div className="discover-item-top">
                      <span className="discover-icon-box">
                        <Icon size={17} />
                      </span>
                      <span className="discover-num">{item.num}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </Link>
                );
              })}
            </div>

            <div className="discover-feature-img-wrap discover-reveal">
              <LazyImage
                src="/products/floral-applique-corset-dress.jpg"
                alt="Detailed floral crochet craftsmanship"
              />
            </div>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH SECTION */}
      <section className="contact-lavender-section">
        <div className="container">
          <div className="contact-section-header contact-reveal">
            <h2>Get in Touch</h2>
            <p>
              For inquiries, custom colors, sizing, or collaborations — message
              us directly on WhatsApp.
            </p>
          </div>

          <div className="contact-form-card contact-reveal">
            <form onSubmit={handleContactSubmit}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="home-first-name">First name *</label>
                  <input
                    id="home-first-name"
                    type="text"
                    required
                    className="form-input"
                    value={contactForm.firstName}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, firstName: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="home-last-name">Last name *</label>
                  <input
                    id="home-last-name"
                    type="text"
                    required
                    className="form-input"
                    value={contactForm.lastName}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, lastName: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="home-email">Email or Phone *</label>
                <input
                  id="home-email"
                  type="text"
                  required
                  className="form-input"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, email: e.target.value }))
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="home-message">Your Message *</label>
                <textarea
                  id="home-message"
                  required
                  className="form-textarea"
                  placeholder="Tell us what you'd like to order or customize..."
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, message: e.target.value }))
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-pill-dark"
                style={{ width: '100%' }}
              >
                Send via WhatsApp
              </button>

              {submitted && (
                <p
                  style={{
                    marginTop: '12px',
                    textAlign: 'center',
                    fontSize: '0.84rem',
                    color: 'var(--brown-700)',
                  }}
                >
                  Opening WhatsApp with your message!
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
