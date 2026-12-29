import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLang } from '../context/LangContext';

const GALLERY_ITEMS = [
  {
    id: 1,
    src: '/images/hero-arch.jpg',
    title: 'Olive Grove Chuppah',
    category: 'ceremony',
    bw: false,
    arch: true,
    year: '2026',
  },
  {
    id: 2,
    src: '/images/bw-candid.jpg',
    title: 'After the Vows',
    category: 'monochrome',
    bw: true,
    arch: false,
    year: '2026',
  },
  {
    id: 3,
    src: '/images/editorial-wall.jpg',
    title: 'Mediterranean Silence',
    category: 'editorial',
    bw: false,
    arch: false,
    year: '2026',
  },
  {
    id: 4,
    src: '/images/steps-editorial.jpg',
    title: 'Villa Colonnade',
    category: 'editorial',
    bw: false,
    arch: false,
    year: '2026',
  },
  {
    id: 5,
    src: '/images/bw-triptych.jpg',
    title: 'Before the Room Enters',
    category: 'monochrome',
    bw: true,
    arch: true,
    year: '2026',
  },
  {
    id: 6,
    src: '/images/golden-embrace.jpg',
    title: 'Last Light',
    category: 'ceremony',
    bw: false,
    arch: false,
    year: '2026',
  },
  {
    id: 7,
    src: '/images/coast-editorial.jpg',
    title: 'Coastal Horizon',
    category: 'editorial',
    bw: false,
    arch: false,
    year: '2026',
  },
  {
    id: 8,
    src: '/images/bw-application.jpg',
    title: 'First Dance Study',
    category: 'monochrome',
    bw: true,
    arch: false,
    year: '2026',
  },
  {
    id: 9,
    src: '/images/bts-academy.jpg',
    title: 'Ceremony Atmosphere',
    category: 'ceremony',
    bw: false,
    arch: true,
    year: '2026',
  },
];

export default function Portfolio() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visible =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="page-top-spacer">
      {/* Page 5 Faithful Grainy Silver Header */}
      <section className="portfolio-banner grain-light-canvas">
        <div className="grain-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              fontSize: '0.84rem',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            {t.portfolio.date}
          </div>
          <h1 className="portfolio-display-title">{t.portfolio.title}</h1>
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            {t.portfolio.subtitle}
          </div>
        </div>
      </section>

      {/* Filterable Editorial Archive */}
      <section style={{ padding: 'clamp(56px, 8vh, 96px) 0', background: 'var(--silk)' }}>
        <div className="container">
          <div className="portfolio-filter-bar">
            {t.portfolio.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-pill ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {visible.map((item) => (
              <figure
                key={item.id}
                className={`portfolio-item ${item.arch ? 'arch-top' : ''}`}
                onClick={() => setLightboxItem(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className={item.bw ? 'bw-photo' : ''}
                  loading="lazy"
                />
                <figcaption className="portfolio-item-caption">
                  <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{item.title}</span>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', opacity: 0.78 }}>
                    {item.year}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="lightbox-backdrop" onClick={() => setLightboxItem(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className={lightboxItem.bw ? 'bw-photo' : ''}
            />
            <div
              style={{
                color: 'var(--ivory)',
                fontSize: '0.86rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {lightboxItem.title} — POPULAR ARCHIVE
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
