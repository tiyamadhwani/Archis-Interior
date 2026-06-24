import React, { useState } from 'react';
import './Portfolio.css';

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Exterior', 'Landscape', 'Vastu'];

const projects = [
  { id: 1, title: 'Meditation Studio', category: 'Office', location: 'Udaipur', style: 'Modern Zen', area: '1200 sq ft', desc: 'Custom meditation and yoga studio with string dividers and spiritual design elements. Integrated Vastu principles for positive energy flow.', image: '/portfolio_1.jpg' },
  { id: 2, title: 'Yoga Studio Complex', category: 'Office', location: 'Ahmedabad', style: 'Contemporary', area: '2400 sq ft', desc: 'Large yoga studio with mirrored walls, proper lighting, and neutral tones. Designed for flexibility and calm ambiance.', image: '/portfolio_2.jpg' },
  { id: 3, title: 'Professional Studio Space', category: 'Office', location: 'Udaipur', style: 'Modern', area: '1800 sq ft', desc: 'Multipurpose studio with clean aesthetics, proper flooring, and professional setup for fitness and wellness activities.', image: '/portfolio_3.jpg' },
  { id: 4, title: 'Restaurant Bar & Lounge', category: 'Living Room', location: 'Ahmedabad', style: 'Luxury Contemporary', area: '3500 sq ft', desc: 'Premium restaurant with panoramic views, leather furniture, ambient lighting, and sophisticated interior design.', image: '/portfolio_4.jpg' },
  { id: 5, title: 'Cocktail Bar Design', category: 'Living Room', location: 'Udaipur', style: 'Modern Luxury', area: '2200 sq ft', desc: 'Stylish bar with wooden slatted wall, premium bottle display, pendant lighting, and elegant seating arrangements.', image: '/portfolio_5.jpg' },
  { id: 6, title: 'Lounge Lounge Space', category: 'Living Room', location: 'Ahmedabad', style: 'Contemporary', area: '1600 sq ft', desc: 'Modern lounge with orange accent sofa, glass elements, plants, and premium lighting creating sophisticated ambiance.', image: '/portfolio_6.jpg' },
  { id: 7, title: 'Corporate Reception Area', category: 'Office', location: 'Udaipur', style: 'Professional Modern', area: '900 sq ft', desc: 'Grand reception with wooden door entrance, warm lighting, and welcoming interior design for corporate spaces.', image: '/portfolio_7.jpg' },
  { id: 8, title: 'Hotel Reception - AASHYANA', category: 'Office', location: 'Ahmedabad', style: 'Luxury', area: '1400 sq ft', desc: 'Premium hotel reception with elegant lighting, marble finishes, and sophisticated hospitality design elements.', image: '/portfolio_8.jpg' },
  { id: 9, title: 'Living Room Suite', category: 'Living Room', location: 'Udaipur', style: 'Modern Luxury', area: '1100 sq ft', desc: 'Contemporary living room with teal sofa, warm lighting, wood accents, and comfortable family ambiance.', image: '/portfolio_9.jpg' },
  { id: 10, title: 'Master Bedroom Design', category: 'Bedroom', location: 'Ahmedabad', style: 'Luxury', area: '650 sq ft', desc: 'Premium bedroom with wooden accents, warm lighting, and elegant furnishings creating a luxurious retreat.', image: '/portfolio_10.jpg' },
  { id: 11, title: 'Dining Room - Restaurant', category: 'Living Room', location: 'Udaipur', style: 'Contemporary', area: '1800 sq ft', desc: 'Elegant dining space with nature-inspired wall murals, yellow seating, and curated restaurant ambiance.', image: '/portfolio_11.jpg' },
  { id: 12, title: 'Fine Dining Restaurant', category: 'Living Room', location: 'Ahmedabad', style: 'Luxury Contemporary', area: '2800 sq ft', desc: 'Upscale dining with industrial ceiling, ambient lighting, bottle display wall, and premium table settings.', image: '/portfolio_12.jpg' },
  { id: 13, title: 'Restaurant Interior', category: 'Living Room', location: 'Udaipur', style: 'Modern', area: '2200 sq ft', desc: 'Contemporary restaurant with detailed table setup, ambient lighting, and sophisticated dining experience design.', image: '/portfolio_13.jpg' },
  { id: 14, title: 'Guest Bedroom Suite', category: 'Bedroom', location: 'Ahmedabad', style: 'Luxury Comfort', area: '700 sq ft', desc: 'Warm and inviting guest bedroom with orange tones, proper lighting, and comfortable furnishings.', image: '/portfolio_14.jpg' },
  { id: 15, title: 'Bedroom with Desk Area', category: 'Bedroom', location: 'Udaipur', style: 'Contemporary Luxury', area: '750 sq ft', desc: 'Complete bedroom suite with desk workspace, warm ambiance, wood accents, and functional luxury design.', image: '/portfolio_15.jpg' },
  { id: 16, title: 'Bedroom Lounge Area', category: 'Bedroom', location: 'Ahmedabad', style: 'Modern', area: '800 sq ft', desc: 'Bedroom with integrated lounge area, warm lighting, natural elements, and comfortable seating arrangement.', image: '/portfolio_16.jpg' },
  { id: 17, title: 'Premium Restaurant - Evening', category: 'Living Room', location: 'Udaipur', style: 'Luxury', area: '3000 sq ft', desc: 'Exquisite restaurant with professional ambiance, premium lighting, leather furniture, and fine dining setup.', image: '/portfolio_17.jpg' },
  { id: 18, title: 'Lounge & Bar Area', category: 'Living Room', location: 'Ahmedabad', style: 'Contemporary Luxury', area: '2600 sq ft', desc: 'Sophisticated lounge with leather seating, ambient lighting, bottle display, and premium hospitality design.', image: '/portfolio_18.jpg' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  const [selected, setSelected] = useState(null);

  return (
    <div className="portfolio-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">Our Work</p>
          <h1>The <em>Portfolio</em></h1>
          <p>16 years of transformative spaces across Ahmedabad & Udaipur</p>
        </div>
      </div>

      <section className="portfolio-main">
        <div className="container">
          {/* FILTERS */}
          <div className="port-filters">
            {categories.map(c => (
              <button
                key={c}
                className={`port-filter ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="port-grid">
            {filtered.map((p, i) => (
              <div
                className={`port-item ${i === 0 ? 'large' : ''}`}
                key={p.id}
                onClick={() => setSelected(p)}
              >
                <div className="pi-img">
                  <img src={p.image} alt={p.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
                <div className="pi-info">
                  <div className="pi-meta">
                    <span className="pi-cat">{p.category}</span>
                    <span className="pi-loc">LOCATION: {p.location}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <div className="pi-details">
                    <span>{p.style}</span>
                    <span>·</span>
                    <span>{p.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <div className="lb-panel" onClick={e => e.stopPropagation()}>
            <button className="lb-close" onClick={() => setSelected(null)}>✕</button>
            <div className="lb-img">
              <img src={selected.image} alt={selected.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <div className="lb-info">
              <p className="section-label">{selected.category}</p>
              <h2>{selected.title}</h2>
              <div className="gold-line left" />
              <p className="lb-desc">{selected.desc}</p>
              <div className="lb-meta">
                <div className="lb-meta-item"><span>Location</span><strong>{selected.location}</strong></div>
                <div className="lb-meta-item"><span>Style</span><strong>{selected.style}</strong></div>
                <div className="lb-meta-item"><span>Area</span><strong>{selected.area}</strong></div>
              </div>
              <a href={`https://wa.me/919727695656?text=Hello%2C+I+saw+${selected.title}+in+your+portfolio+and+I%27m+interested+in+a+similar+project.`}
                 className="btn-gold" target="_blank" rel="noreferrer"
                 style={{marginTop:'2rem', display:'inline-flex'}}>
                Enquire About This Project
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
