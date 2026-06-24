import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src="/logo.png" alt="Archi's Interior's" className="footer-logo-img" />
            </div>
            <p className="footer-tagline">Crafting Spaces That Inspire</p>
            <p className="footer-owner">— A Archana Singh Kumawat</p>
            <p className="footer-desc">
              Transforming visions into timeless interiors across Ahmedabad & Udaipur.
              Interior Designer, Decorator & Vastu Consultant since 2009.
            </p>
            <div className="footer-hours">
              <span className="hours-dot" />
              Open: 10:00 AM – 7:00 PM (Mon–Sat)
            </div>
          </div>

          <div className="footer-nav">
            <h4>Navigation</h4>
            <ul>
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'],
                ['/portfolio', 'Portfolio'], ['/testimonials', 'Testimonials'],
                ['/client-form', 'Get a Quote']].map(([to, label]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-services">
            <h4>Services</h4>
            <ul>
              {['Interior Design', 'Exterior Design', 'Decoration & Styling',
                'Landscaping', 'Vastu Consultancy'].map(s => (
                <li key={s}><Link to="/services">{s}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <div className="contact-item">
              <span className="ci-icon">📞</span>
              <div>
                <a href="tel:9727695656">+91 97276 95656</a>
                <a href="tel:9928083763">+91 99280 83763</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="ci-icon">✉️</span>
              <a href="mailto:archinterior2009@gmail.com">archinterior2009@gmail.com</a>
            </div>
            <div className="contact-item">
              <span className="ci-icon">📍</span>
              <span>Ahmedabad & Udaipur, India</span>
            </div>
            <a href="https://wa.me/919727695656?text=Hello%2C+I%27d+like+to+inquire+about+your+services"
               className="footer-whatsapp" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-line" />
          <p>© {year} Archi's Interior's by A Archana Singh Kumawat. All rights reserved. | Ahmedabad & Udaipur</p>
        </div>
      </div>
    </footer>
  );
}
