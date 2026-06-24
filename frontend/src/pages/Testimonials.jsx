import React from 'react';
import './Testimonials.css';

const testimonials = [
  { name: 'Rajesh Patel', location: 'Ahmedabad', project: 'Luxury Villa Interior', rating: 5, text: 'Archi\'s Interiors transformed our home beyond imagination. The attention to detail, quality of materials, and execution were exceptional. A Archana\'s team understood our vision perfectly and delivered on every promise. Our home is now featured in a design magazine!' },
  { name: 'Priya Sharma', location: 'Udaipur', project: 'Office Interior Design', rating: 5, text: 'Our office was redesigned with incredible professionalism. The workspace is now both beautiful and functional. The team was punctual, respectful of our business operations, and maintained the budget perfectly. All our employees love the new space.' },
  { name: 'Vikram Singh', location: 'Ahmedabad', project: 'Complete Home Renovation', rating: 5, text: 'The combination of Vastu consultancy with interior design was unique and transformative. Our new home not only looks stunning but feels incredibly balanced. A Archana\'s expertise in merging traditional wisdom with modern design is remarkable.' },
  { name: 'Neha Desai', location: 'Udaipur', project: 'Exterior & Landscaping', rating: 5, text: 'The exterior design and landscaping of our bungalow has become a neighborhood landmark. Guests constantly compliment the entrance and garden design. The quality of work is evident in every detail, from the stone selection to the lighting design.' },
  { name: 'Anil Khanna', location: 'Ahmedabad', project: 'Bedroom Suite Design', rating: 5, text: 'They listened to every requirement and delivered a bedroom suite that exceeds our expectations. The color palette, lighting, and furniture selection are all perfect. We absolutely love waking up in this beautiful space every day.' },
  { name: 'Sunita Bhat', location: 'Udaipur', project: 'Showroom Interior', rating: 5, text: 'Our showroom design by Archi\'s Interiors has significantly increased customer dwell time and sales. The layout is smart, the aesthetics are premium, and the functionality is perfect. Definitely the best investment we made for our business.' },
];

export default function Testimonials() {
  return (
    <div className="testimonials-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">Client Stories</p>
          <h1>What Our Clients <em>Say</em></h1>
          <p>Over 500 happy clients across Ahmedabad & Udaipur</p>
        </div>
      </div>

      <section className="testi-main">
        <div className="container">
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div className={`testi-card ${i === 0 ? 'featured' : ''}`} key={i}>
                <div className="tc-stars">
                  {'★'.repeat(t.rating)}
                </div>
                <p className="tc-text">"{t.text}"</p>
                <div className="tc-author">
                  <div className="tc-avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                    <span className="tc-project">{t.project}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {[
              { icon: '◆', value: '16+', label: 'Years in Business' },
              { icon: '◆', value: '500+', label: 'Projects Completed' },
              { icon: '◆', value: '100%', label: 'Client Satisfaction' },
              { icon: '◆', value: '2', label: 'Cities Served' },
            ].map((t, i) => (
              <div className="trust-item" key={i}>
                <span className="ti-icon">{t.icon}</span>
                <span className="ti-value">{t.value}</span>
                <span className="ti-label">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE CTA */}
      <section className="review-cta">
        <div className="container" style={{textAlign:'center'}}>
          <p className="section-label">Share Your Experience</p>
          <h2>Loved Working <em>With Us?</em></h2>
          <p style={{color:'#8A8070', marginBottom:'2rem'}}>Your review helps others find us and helps us grow.</p>
          <a href="https://wa.me/919727695656?text=I+would+like+to+share+my+experience+with+Archi%27s+Interiors"
             className="btn-gold" target="_blank" rel="noreferrer">
            Share Feedback
          </a>
        </div>
      </section>
    </div>
  );
}
