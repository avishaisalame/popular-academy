import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function Track() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <main className="page-top-spacer">
      {/* Grainy Dark Editorial Hero */}
      <section
        className="grain-dark-canvas"
        style={{ padding: 'clamp(72px, 11vh, 130px) 0', textAlign: 'center' }}
      >
        <div className="grain-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: 880 }}>
          <p
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--sand)',
              marginBottom: 20,
            }}
          >
            {t.track.eyebrow}
          </p>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 4.6rem)',
              fontWeight: 600,
              letterSpacing: '-0.05em',
              lineHeight: 0.98,
              marginBottom: 32,
            }}
          >
            {t.track.title}
          </h1>
          <Link to="/apply" className="btn-editorial light">
            <span>{t.hero.ctaPrimary}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Cohort Key Specs Bar */}
      <section style={{ background: 'var(--ivory)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container" style={{ paddingBlock: 'clamp(40px, 6vh, 64px)' }}>
          <p className="section-eyebrow" style={{ marginBottom: 24 }}>
            {t.track.specsTitle}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 24,
            }}
          >
            {t.track.specs.map((spec) => (
              <div
                key={spec.label}
                style={{
                  borderTop: '1px solid var(--obsidian)',
                  paddingTop: 14,
                }}
              >
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: 'var(--muted)',
                    marginBottom: 6,
                  }}
                >
                  {spec.label}
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Stage Syllabus Accordion */}
      <section style={{ padding: 'clamp(72px, 10vh, 120px) 0', background: 'var(--silk)' }}>
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">CURRICULUM ARCHITECTURE</p>
              <h2 className="section-title">{t.track.title}</h2>
            </div>
            <div className="brand-swatches" aria-hidden="true">
              <span className="swatch-quarter sand" />
              <span className="swatch-quarter charcoal" />
              <span className="swatch-quarter obsidian" />
            </div>
          </div>

          <div>
            {t.track.stages.map((stage, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={stage.num} className="syllabus-item">
                  <button
                    type="button"
                    className="syllabus-trigger"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="syllabus-trigger-left">
                      <span className="syllabus-num">{stage.num}</span>
                      <span className="syllabus-title">{stage.title}</span>
                    </div>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </button>

                  {isOpen && (
                    <div className="syllabus-body">
                      <p>{stage.desc}</p>
                      <ul className="syllabus-bullets">
                        {stage.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: 'clamp(64px, 9vh, 110px) 0', background: 'var(--ivory)' }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <p className="section-eyebrow">ADMISSIONS FAQ</p>
          <h2 className="section-title" style={{ marginBottom: 40 }}>
            {t.track.faqTitle}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {t.track.faqs.map((item) => (
              <div
                key={item.q}
                style={{
                  borderTop: '1px solid var(--border-light)',
                  paddingTop: 22,
                }}
              >
                <h3
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 500,
                    letterSpacing: '-0.025em',
                    marginBottom: 10,
                  }}
                >
                  {item.q}
                </h3>
                <p style={{ color: 'var(--charcoal)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 52 }}>
            <Link to="/apply" className="btn-editorial">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
