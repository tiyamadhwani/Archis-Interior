import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const values = [
  { 
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 250%22%3E%3Crect fill=%22%23D8C8C8%22 width=%22300%22 height=%22250%22/%3E%3Crect fill=%22%23968778%22 x=%2230%22 y=%2230%22 width=%22240%22 height=%22190%22 rx=%228%22/%3E%3Ctext x=%22150%22 y=%22125%22 font-size=%2224%22 fill=%22%23EDE4DC%22 text-anchor=%22middle%22 font-family=%22serif%22%3ECreative Vision%3C/text%3E%3C/svg%3E',
    title: 'Creative Vision', 
    desc: 'Every space is a canvas. We bring artistic vision and functional clarity together.' 
  },
  { 
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 250%22%3E%3Crect fill=%22%23E1D2D2%22 width=%22300%22 height=%22250%22/%3E%3Crect fill=%22%23003C69%22 x=%2230%22 y=%2230%22 width=%22240%22 height=%22190%22 rx=%228%22/%3E%3Ctext x=%22150%22 y=%22125%22 font-size=%2224%22 fill=%22%23EDE4DC%22 text-anchor=%22middle%22 font-family=%22serif%22%3EClient-First%3C/text%3E%3C/svg%3E',
    title: 'Client-First', 
    desc: 'Your lifestyle, preferences, and budget shape every design decision we make.' 
  },
  { 
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 250%22%3E%3Crect fill=%22%23F4EFEA%22 width=%22300%22 height=%22250%22/%3E%3Crect fill=%22%23004B78%22 x=%2230%22 y=%2230%22 width=%22240%22 height=%22190%22 rx=%228%22/%3E%3Ctext x=%22150%22 y=%22125%22 font-size=%2224%22 fill=%22%23E1D2D2%22 text-anchor=%22middle%22 font-family=%22serif%22%3EQuality Craft%3C/text%3E%3C/svg%3E',
    title: 'Quality Craft', 
    desc: 'We work only with trusted contractors and premium materials for lasting results.' 
  },
  { 
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 250%22%3E%3Crect fill=%22%23EDE4DC%22 width=%22300%22 height=%22250%22/%3E%3Crect fill=%22%23A58778%22 x=%2230%22 y=%2230%22 width=%22240%22 height=%22190%22 rx=%228%22/%3E%3Ctext x=%22150%22 y=%22125%22 font-size=%2224%22 fill=%22%23003C69%22 text-anchor=%22middle%22 font-family=%22serif%22%3EVastu Harmony%3C/text%3E%3C/svg%3E',
    title: 'Vastu Harmony', 
    desc: 'Integrating traditional Vastu wisdom for spaces that feel balanced and prosperous.' 
  },
];

export default function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">Our Story</p>
          <h1>About <em>Archi's Interiors</em></h1>
          <p>16 years of passion, precision, and purposeful design</p>
        </div>
      </div>

      {/* FOUNDER SPOTLIGHT */}
      <section className="founder-section">
        <div className="container">
          <div className="founder-grid">
            <div className="founder-visual">
              <div className="fv-card">
                <img src="/branding1.jpg" alt="Archi's Interiors Branding" className="fv-img" />
              </div>
              <div className="fv-badge">
                <span className="fv-year">2009</span>
                <span className="fv-label">Founded</span>
              </div>
            </div>
            <div className="founder-content">
              <p className="section-label">The Founder</p>
              <h2 className="founder-name script-heading">A Archana Singh Kumawat</h2>
              <p className="founder-role">Interior Designer & Decorator</p>
              <div className="gold-line left" />
              <p className="founder-text">
                With a passion for transforming spaces and 16 years of hands-on experience,
                A Archana Singh Kumawat founded Archi's Interiors in 2009 with a singular vision:
                to make exceptional design accessible to every home and business.
              </p>
              <p className="founder-text">
                Starting with residential projects in Ahmedabad, the studio has grown into a
                full-service design firm serving clients across Ahmedabad and Udaipur, delivering
                over 500 projects that blend beauty, functionality, and Vastu harmony.
              </p>
              <div className="founder-contact">
                <a href="tel:9727695656" className="fc-item">
                  <span>CALL</span> +91 97276 95656
                </a>
                <a href="tel:9928083763" className="fc-item">
                  <span>CALL</span> +91 99280 83763
                </a>
                <a href="mailto:archinterior2009@gmail.com" className="fc-item">
                  <span>EMAIL</span> archinterior2009@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS CARD SECTION */}
      <section className="card-showcase">
        <div className="container">
          <div className="section-header" style={{textAlign:'center', marginBottom:'3rem'}}>
            <p className="section-label">Our Identity</p>
            <h2 className="section-title">The <em>Brand</em></h2>
            <div className="gold-line" />
          </div>
          <div className="card-showcase-grid">
            <div className="cs-card">
              <img src="/branding1.jpg" alt="Archi's Interiors Brand" />
            </div>
            <div className="cs-card">
              <img src="/branding2.jpg" alt="Archi's Interiors Business Card" />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">
          <div className="section-header" style={{textAlign:'center', marginBottom:'4rem'}}>
            <p className="section-label">What Drives Us</p>
            <h2 className="section-title">Our Core <em>Values</em></h2>
            <div className="gold-line" />
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <img src={v.image} alt={v.title} style={{width: '100%', height: '140px', objectFit: 'cover', borderRadius: '6px', marginBottom: '1rem'}} />
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container" style={{textAlign:'center'}}>
          <h2>Ready to Work <em>Together?</em></h2>
          <p>Let's create something extraordinary for your space.</p>
          <div style={{display:'flex', gap:'1rem', justifyContent:'center', marginTop:'2.5rem', flexWrap:'wrap'}}>
            <Link to="/client-form" className="btn-gold">Start a Project</Link>
            <Link to="/contact" className="btn-primary"><span>Contact Us</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
