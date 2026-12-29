import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO, MOTION_PHOTO } from '../constants/media';

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', portfolio: '', consent: false });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#access') {
      const el = document.getElementById('access');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.hash]);

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('access');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.consent || submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('access_key', 'fe59725c-3103-47aa-b290-a7da16daf49b');
      formData.append('subject', 'New Private Application — POPULAR Academy');
      formData.append('from_name', 'POPULAR Academy Website');
      formData.append('name', form.name.trim());
      formData.append('phone', form.phone.trim());
      formData.append('portfolio', form.portfolio.trim() || 'Not provided');
      formData.append(
        'message',
        `Full Name: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nInstagram / Portfolio: ${form.portfolio.trim() || 'Not provided'}\nConsent: Accepted Privacy Policy & Terms of Use`
      );

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Submission failed');
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.message && err.message !== 'Failed to fetch'
          ? `Error: ${err.message}`
          : 'Unable to send right now. Please try again or email info@yourstory.co.il'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content">
      {/* SVG Filter for Horizontal Motion Blur */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="motion-blur-x" x="-20%" y="-10%" width="140%" height="120%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="22 1.2" />
          </filter>
        </defs>
      </svg>

      {/* ================================================================
          ACT I — OPENING SCREEN: DEEPLY BLURRED + SOFT-FOCUS RECTANGLE
         ================================================================ */}
      <section className="focus-hero" aria-label="Opening">
        <img
          src={HERO_PHOTO}
          alt=""
          aria-hidden="true"
          className="focus-img-layer focus-img-blurred"
        />

        <div className="focus-sharp-clip">
          <img
            src={HERO_PHOTO}
            alt="POPULAR Academy of Photography by Your Story Wedd"
            className="focus-img-layer focus-img-sharp"
          />
        </div>

        <div className="focus-vignette" />
        <div className="film-grain" />

        <div className="focus-frame" aria-hidden="true">
          <span className="focus-crosshair" />
        </div>

        {/* 4 Asymmetric Clickable Links */}
        <Link to="/about" className="hero-float-link float-popular">
          popular
        </Link>
        <Link to="/academy" className="hero-float-link float-academy">
          academy
        </Link>
        <Link to="/location" className="hero-float-link float-israel">
          israel
        </Link>
        <a href="#access" onClick={scrollToContact} className="hero-float-link float-contact">
          contact
        </a>

        <div className="focus-scroll-cue" aria-hidden="true">
          <span className="scroll-whisper" />
        </div>
      </section>

      {/* ================================================================
          ACT II — MOTION-BLUR ARCHIVE ON MISTY SILVER CANVAS
         ================================================================ */}
      <section className="motion-section" aria-label="Archive">
        <div className="film-grain" style={{ opacity: 0.16 }} />

        <div className="motion-figure-wrap">
          <img
            src={MOTION_PHOTO}
            alt="Motion blurred monochrome wedding silhouette"
            className="motion-blur-photo"
          />

          <div className="motion-archive-text">
            <div className="archive-row">
              <span>POPULAR ACADEMY</span>
              <span>2027</span>
            </div>
            <div className="archive-row">
              <span>PRIVATE TRACK</span>
              <span>ISRAEL</span>
            </div>
            <div className="archive-row">
              <span>CH. 01</span>
              <span>JAN. 27</span>
              <span>BY INVITE</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          ACT III (FINAL) — PRIVATE ACCESS / LEAVE DETAILS ONLY
         ================================================================ */}
      <section className="access-section" id="access" aria-label="Private Application">
        <img
          src={MOTION_PHOTO}
          alt=""
          aria-hidden="true"
          className="access-bg-blur"
        />
        <div className="film-grain" style={{ opacity: 0.26 }} />

        <div className="access-card">
          <p className="access-eyebrow">JANUARY 2027 — COHORT 01</p>
          <h2 className="access-title">Private Application</h2>

          {submitted ? (
            <div className="access-received" role="status">
              <p
                style={{
                  fontFamily: 'var(--font-regal)',
                  fontSize: '2.1rem',
                  fontWeight: 400,
                  marginBottom: 12,
                }}
              >
                Received.
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-regal)',
                  fontSize: '1.14rem',
                  color: 'var(--white-muted)',
                  letterSpacing: '0.03em',
                  marginBottom: 28,
                }}
              >
                Selected applicants will be contacted privately.
              </p>
              <button
                type="button"
                className="access-submit"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', phone: '', portfolio: '', consent: false });
                }}
              >
                SUBMIT ANOTHER
              </button>
            </div>
          ) : (
            <form className="access-form" onSubmit={handleSubmit}>
              <label className="hairline-group">
                <span className="hairline-label">FULL NAME</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  className="hairline-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </label>

              <label className="hairline-group">
                <span className="hairline-label">PHONE</span>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  className="hairline-input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+972"
                />
              </label>

              <label className="hairline-group">
                <span className="hairline-label">INSTAGRAM / PORTFOLIO</span>
                <input
                  type="text"
                  className="hairline-input"
                  value={form.portfolio}
                  onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                  placeholder="@handle or link"
                />
              </label>

              <label className="consent-label">
                <input
                  type="checkbox"
                  required
                  className="consent-checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                />
                <span>
                  I agree to the <Link to="/privacy">Privacy Policy</Link> and{' '}
                  <Link to="/terms">Terms of Use</Link>, and consent to be contacted by POPULAR /
                  Your Story Wedd regarding my application.
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  style={{
                    color: 'var(--sand)',
                    fontSize: '0.96rem',
                    textAlign: 'center',
                  }}
                >
                  {error}
                </p>
              )}

              <button type="submit" className="access-submit" disabled={submitting}>
                {submitting ? 'SENDING...' : 'REQUEST ACCESS'}
              </button>
            </form>
          )}
        </div>

        <LegalFooter />
      </section>
    </main>
  );
}
