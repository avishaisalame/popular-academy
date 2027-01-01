import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO, MOTION_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function Home() {
  const { t } = useLang();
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
          : t.access.fallbackError
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" className="unified-stage">
      {/* One seamless fixed blurred monochrome canvas across the entire site */}
      <div className="unified-backdrop" aria-hidden="true">
        <img src={HERO_PHOTO} alt="" className="unified-backdrop-img" />
        <div className="focus-vignette" />
        <div className="film-grain" />
      </div>

      <section className="focus-hero" aria-label="Opening">
        <div className="focus-frame">
          <img
            src={HERO_PHOTO}
            alt="POPULAR ACADEMY by Your Story Wedd"
            className="focus-frame-photo"
          />
        </div>

        {/* 6 Asymmetric Clickable Links */}
        <Link to="/about" className="hero-float-link float-popular">
          {t.hero.popular}
        </Link>
        <Link to="/academy" className="hero-float-link float-academy">
          {t.hero.academy}
        </Link>
        <Link to="/courses" className="hero-float-link float-courses">
          {t.hero.courses}
        </Link>
        <Link to="/team" className="hero-float-link float-team">
          {t.hero.team}
        </Link>
        <Link to="/location" className="hero-float-link float-israel">
          {t.hero.israel}
        </Link>
        <a href="#access" onClick={scrollToContact} className="hero-float-link float-contact">
          {t.hero.contact}
        </a>
      </section>

      <section className="motion-section" aria-label="Archive">
        <div className="motion-figure-wrap">
          <img
            src={MOTION_PHOTO}
            alt=""
            aria-hidden="true"
            className="motion-blur-echo"
          />
          <img
            src={MOTION_PHOTO}
            alt="POPULAR Academy — Couple in Stone Archway"
            className="motion-blur-photo"
          />

          <div className="motion-archive-text">
            <div className="archive-row">
              <span>{t.motion.row1Left}</span>
              <span>{t.motion.row1Right}</span>
            </div>
            <div className="archive-row">
              <span>{t.motion.row2Left}</span>
              <span>{t.motion.row2Right}</span>
            </div>
            <div className="archive-row">
              <span>{t.motion.row3A}</span>
              <span>{t.motion.row3B}</span>
              <span>{t.motion.row3C}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="access-section" id="access" aria-label={t.access.title}>
        <div className="access-card">
          <p className="access-eyebrow">{t.access.eyebrow}</p>
          <h2 className="access-title">{t.access.title}</h2>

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
                {t.access.receivedTitle}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-regal)',
                  fontSize: '1.14rem',
                  color: 'var(--white-muted)',
                  letterSpacing: '0.02em',
                  marginBottom: 28,
                }}
              >
                {t.access.receivedBody}
              </p>
              <button
                type="button"
                className="access-submit"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', phone: '', portfolio: '', consent: false });
                }}
              >
                {t.access.reset}
              </button>
            </div>
          ) : (
            <form className="access-form" onSubmit={handleSubmit}>
              <label className="hairline-group">
                <span className="hairline-label">{t.access.nameLabel}</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  className="hairline-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.access.namePlaceholder}
                />
              </label>

              <label className="hairline-group">
                <span className="hairline-label">{t.access.phoneLabel}</span>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  dir="ltr"
                  className="hairline-input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.access.phonePlaceholder}
                />
              </label>

              <label className="hairline-group">
                <span className="hairline-label">{t.access.portfolioLabel}</span>
                <input
                  type="text"
                  className="hairline-input"
                  value={form.portfolio}
                  onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                  placeholder={t.access.portfolioPlaceholder}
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
                  {t.access.consentPrefix}
                  <Link to="/privacy">{t.access.consentPrivacy}</Link>
                  {t.access.consentAnd}
                  <Link to="/terms">{t.access.consentTerms}</Link>
                  {t.access.consentSuffix}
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
                {submitting ? t.access.sending : t.access.submit}
              </button>
            </form>
          )}
        </div>

        <LegalFooter />
      </section>
    </main>
  );
}
