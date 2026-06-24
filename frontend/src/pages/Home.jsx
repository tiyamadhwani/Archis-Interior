import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const services = [
  { icon: '■', title: 'Interior Design', desc: 'Bespoke spaces that reflect your personality — from concept to completion.' },
  { icon: '■', title: 'Exterior Design', desc: 'Façades and outdoor spaces that create compelling first impressions.' },
  { icon: '■', title: 'Landscaping', desc: 'Curated gardens and outdoor sanctuaries blending nature with architecture.' },
  { icon: '■', title: 'Vastu Consultancy', desc: 'Harmonize your space with ancient Vastu principles for well-being & prosperity.' },
];
const stats = [
  { value: '16+', label: 'Years of Excellence' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '2', label: 'Cities Served' },
  { value: '100%', label: 'Client Satisfaction' },
];
const categories = ['Living Room', 'Bedroom', 'Kitchen', 'Office', 'Exterior', 'Landscape'];

export default function Home() {
  const heroRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroContent = heroRef.current.querySelector('.hero-content');
        if (heroContent) heroContent.style.transform = `translateY(${window.scrollY * 0.2}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-overlay" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Est. 2009 · Ahmedabad & Udaipur</p>
          <h1 className="hero-title">
            We Design
            <span className="hero-script">Spaces That Inspire</span>
          </h1>
          <p className="hero-subtitle">
            16 years of transforming living spaces into extraordinary experiences.<br />
            Interior • Exterior • Landscape • Vastu
          </p>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn-primary"><span>View Our Work</span></Link>
            <Link to="/client-form" className="btn-gold">Start Your Project</Link>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span><div className="scroll-line" />
        </div>
        <div className="hero-owner-tag">
          <span className="ot-name">A Archana Singh Kumawat</span>
          <span className="ot-role">Principal Designer & Decorator</span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar">
        <div className="stats-inner">
          {stats.map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-left">
              <p className="section-label">About Studio</p>
              <h2 className="section-title intro-heading">
                Where Art Meets<br /><em>Architecture</em>
              </h2>
              <div className="gold-line left" />
              <p className="intro-text">
                Archi's Interiors is a premier design studio led by <strong style={{color:'#E8DDD0'}}>A Archana Singh Kumawat</strong>,
                crafting thoughtful, beautiful spaces since 2009. With over 500 completed
                projects across Ahmedabad and Udaipur, we bring together aesthetic sensibility,
                functional precision, and Vastu wisdom.
              </p>
              <p className="intro-text">
                Every project begins with listening — understanding how you live, work, and
                dream — then translating that into spaces of lasting beauty and purpose.
              </p>
              <Link to="/about" className="btn-primary" style={{marginTop:'2rem'}}>
                <span>Our Story</span>
              </Link>
            </div>
            <div className="intro-right">
              <div className="intro-visual">
                <div className="iv-main">
                  <div className="iv-placeholder iv-large">
                    <span>🏛</span><p>Signature Living Space</p>
                  </div>
                </div>
                <div className="iv-accent">
                  <div className="iv-placeholder iv-small">
                    <span>✨</span><p>Detail Work</p>
                  </div>
                  <div className="quote-card">
                    <p>"Design is not just what it looks like — it's how it makes you feel."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">What We Offer</p>
            <h2 className="section-title">Our <em>Services</em></h2>
            <div className="gold-line" />
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div className="sc-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/services" className="sc-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="portfolio-preview">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Our Work</p>
            <h2 className="section-title">Featured <em>Projects</em></h2>
            <div className="gold-line" />
          </div>
          <div className="pp-categories">
            {categories.map(c => <span className="pp-cat" key={c}>{c}</span>)}
          </div>
          <div className="pp-grid">
            {[
              { id: 1, image: '/portfolio_1.jpg', title: 'Meditation Studio', location: 'Udaipur', style: 'Modern Zen' },
              { id: 2, image: '/portfolio_4.jpg', title: 'Restaurant Bar', location: 'Ahmedabad', style: 'Luxury' },
              { id: 3, image: '/portfolio_9.jpg', title: 'Living Room Suite', location: 'Udaipur', style: 'Modern' },
              { id: 4, image: '/portfolio_10.jpg', title: 'Bedroom Design', location: 'Ahmedabad', style: 'Luxury' },
              { id: 5, image: '/portfolio_6.jpg', title: 'Lounge Space', location: 'Ahmedabad', style: 'Contemporary' },
              { id: 6, image: '/portfolio_18.jpg', title: 'Bar & Lounge', location: 'Ahmedabad', style: 'Premium' },
            ].map(p => (
              <div className="pp-item" key={p.id}>
                <img src={p.image} alt={p.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                <div className="pp-overlay">
                  <h4>{p.title}</h4><p>{p.location} · {p.style}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'3rem'}}>
            <Link to="/portfolio" className="btn-primary"><span>View Full Portfolio</span></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-inner">
          <p className="section-label" style={{textAlign:'center'}}>Ready to Begin?</p>
          <h2>Transform Your Space</h2>
          <span className="cta-script">Into Something Extraordinary</span>
          <p>Available Mon–Sat, 10:00 AM – 7:00 PM</p>
          <div className="cta-actions">
            <Link to="/client-form" className="btn-gold">Start Your Project</Link>
            <a href="https://wa.me/919727695656" target="_blank" rel="noreferrer" className="btn-primary">
              <span>WhatsApp Us</span>
            </a>
          </div>
          <p className="cta-contact">
            <a href="tel:9727695656">+91 97276 95656</a>
            <span className="dot">·</span>
            <a href="tel:9928083763">+91 99280 83763</a>
          </p>
        </div>
      </section>

      {/* WhatsApp Float */}
      <a href="https://wa.me/919727695656?text=Hello%2C+I+am+interested+in+Archi%27s+Interior%27s+services"
         className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
