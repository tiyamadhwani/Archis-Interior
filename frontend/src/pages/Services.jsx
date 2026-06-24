import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    id: 'interior',
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23E1D2D2%22 width=%22400%22 height=%22300%22/%3E%3Crect fill=%22%23003C69%22 x=%2250%22 y=%2280%22 width=%22300%22 height=%22140%22 rx=%2210%22/%3E%3Ctext x=%22200%22 y=%22155%22 font-size=%2232%22 fill=%22%23EDE4DC%22 text-anchor=%22middle%22 font-family=%22serif%22 font-weight=%22bold%22%3EInterior Design%3C/text%3E%3C/svg%3E',
    title: 'Interior Design',
    tagline: 'Spaces that reflect your soul',
    desc: 'From conceptual design to final execution, we craft interior spaces that balance aesthetics with functionality. Every room is designed to tell a unique story while meeting the practical needs of modern living.',
    features: ['Space Planning & Layout', '3D Visualization', 'Material & Finish Selection', 'Furniture Curation', 'Lighting Design', 'Complete Project Management'],
    types: ['Residential', 'Commercial', 'Hospitality', 'Retail'],
  },
  {
    id: 'exterior',
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23EDE4DC%22 width=%22400%22 height=%22300%22/%3E%3Crect fill=%22%23004B78%22 x=%2250%22 y=%2280%22 width=%22300%22 height=%22140%22 rx=%2210%22/%3E%3Ctext x=%22200%22 y=%22155%22 font-size=%2232%22 fill=%22%23E1D2D2%22 text-anchor=%22middle%22 font-family=%22serif%22 font-weight=%22bold%22%3EExterior Design%3C/text%3E%3C/svg%3E',
    title: 'Exterior Design',
    tagline: 'First impressions that last forever',
    desc: 'Your building\'s exterior is its identity. We design facades, entrances, and outdoor architectural elements that create a lasting impression while harmonizing with the surrounding environment.',
    features: ['Façade Design', 'Entrance & Gate Design', 'Exterior Lighting', 'Material Specification', 'Colour Consultation', 'Architectural Detailing'],
    types: ['Bungalows', 'Apartments', 'Villas', 'Commercial Complexes'],
  },
  {
    id: 'decorator',
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23D8C8C8%22 width=%22400%22 height=%22300%22/%3E%3Crect fill=%22%23968778%22 x=%2250%22 y=%2280%22 width=%22300%22 height=%22140%22 rx=%2210%22/%3E%3Ctext x=%22200%22 y=%22155%22 font-size=%2228%22 fill=%22%23E1D2D2%22 text-anchor=%22middle%22 font-family=%22serif%22 font-weight=%22bold%22%3EDecoration %26amp; Styling%3C/text%3E%3C/svg%3E',
    title: 'Decoration & Styling',
    tagline: 'The art of finishing touches',
    desc: 'Transform any space with our expert decoration services. From curating art and accessories to complete interior styling, we add the layers of personality and warmth that make a house feel like home.',
    features: ['Art Curation & Placement', 'Soft Furnishings', 'Accessories & Décor', 'Plant Styling', 'Seasonal Decoration', 'Event Staging'],
    types: ['Homes', 'Showrooms', 'Hotels', 'Events'],
  },
  {
    id: 'landscaping',
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23E1D2D2%22 width=%22400%22 height=%22300%22/%3E%3Crect fill=%22%23004B78%22 x=%2250%22 y=%2280%22 width=%22300%22 height=%22140%22 rx=%2210%22/%3E%3Ctext x=%22200%22 y=%22155%22 font-size=%2232%22 fill=%22%23E1D2D2%22 text-anchor=%22middle%22 font-family=%22serif%22 font-weight=%22bold%22%3ELandscaping%3C/text%3E%3C/svg%3E',
    title: 'Landscaping',
    tagline: 'Nature, by design',
    desc: 'We design outdoor spaces that seamlessly blend nature with architecture. From lush garden retreats to low-maintenance courtyard designs, every landscape project is tailored to the climate, lifestyle, and aesthetics of the property.',
    features: ['Garden Design', 'Terrace & Balcony Gardens', 'Water Features', 'Outdoor Furniture', 'Hardscaping', 'Irrigation Planning'],
    types: ['Private Gardens', 'Terraces', 'Courtyards', 'Commercial Landscapes'],
  },
  {
    id: 'vastu',
    image: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23F4EFEA%22 width=%22400%22 height=%22300%22/%3E%3Crect fill=%22%23003C69%22 x=%2250%22 y=%2280%22 width=%22300%22 height=%22140%22 rx=%2210%22/%3E%3Ctext x=%22200%22 y=%22155%22 font-size=%2228%22 fill=%22%23EDE4DC%22 text-anchor=%22middle%22 font-family=%22serif%22 font-weight=%22bold%22%3EVastu Consultancy%3C/text%3E%3C/svg%3E',
    title: 'Vastu Consultancy',
    tagline: 'Harmony, energy, prosperity',
    desc: 'Harness the ancient science of Vastu Shastra to align your space with positive energy flows. Our Vastu consultancy integrates traditional wisdom with modern design sensibilities, creating environments that support well-being, success, and harmony.',
    features: ['Site & Plot Analysis', 'Room Orientation Guidance', 'Energy Flow Optimization', 'New Construction Vastu', 'Remedies for Existing Spaces', 'Business & Commercial Vastu'],
    types: ['Homes', 'Offices', 'Factories', 'Commercial Spaces'],
  },
];

export default function Services() {
  const [active, setActive] = useState('interior');
  const current = services.find(s => s.id === active);

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">What We Do</p>
          <h1>Our <em>Services</em></h1>
          <p>Comprehensive design solutions under one roof</p>
        </div>
      </div>

      <section className="services-explorer">
        <div className="container">
          <div className="se-layout">
            <aside className="se-sidebar">
              {services.map(s => (
                <button
                  key={s.id}
                  className={`se-tab ${active === s.id ? 'active' : ''}`}
                  onClick={() => setActive(s.id)}
                >
                  <span className="se-tab-label">{s.title}</span>
                  <span className="se-tab-arrow">→</span>
                </button>
              ))}
            </aside>
            <div className="se-content">
              <div className="se-header">
                <img src={current.image} alt={current.title} className="se-image" style={{width: '120px', height: '90px', borderRadius: '8px', objectFit: 'cover'}} />
                <div>
                  <p className="section-label">{current.tagline}</p>
                  <h2>{current.title}</h2>
                </div>
              </div>
              <div className="gold-line left" style={{marginBottom:'2rem'}} />
              <p className="se-desc">{current.desc}</p>
              <div className="se-body">
                <div className="se-features">
                  <h4>What's Included</h4>
                  <ul>
                    {current.features.map(f => (
                      <li key={f}><span className="feat-dot">◆</span>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="se-types">
                  <h4>Project Types</h4>
                  <div className="type-tags">
                    {current.types.map(t => (
                      <span className="type-tag" key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="se-cta-box">
                    <p>Interested in this service?</p>
                    <Link to="/client-form" className="btn-gold" style={{marginTop:'1rem', display:'inline-flex'}}>
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="our-process">
        <div className="container">
          <div className="section-header" style={{textAlign:'center', marginBottom:'4rem'}}>
            <p className="section-label">How We Work</p>
            <h2 className="section-title">Our Design <em>Process</em></h2>
            <div className="gold-line" />
          </div>
          <div className="process-steps">
            {[
              { num: '01', title: 'Consultation', desc: 'We begin with a detailed consultation to understand your vision, requirements, and budget.' },
              { num: '02', title: 'Concept Design', desc: 'Our designers develop multiple concept directions with mood boards and initial sketches.' },
              { num: '03', title: '3D Visualization', desc: 'Photorealistic 3D renders bring your space to life before a single nail is hammered.' },
              { num: '04', title: 'Execution', desc: 'We oversee every detail of implementation with trusted contractors and suppliers.' },
            ].map((step, i) => (
              <div className="process-step" key={i}>
                <span className="ps-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {i < 3 && <span className="ps-arrow">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
