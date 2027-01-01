import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, X } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function AccessibilityMenu() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [noMotion, setNoMotion] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', largeText);
    root.classList.toggle('a11y-high-contrast', highContrast);
    root.classList.toggle('a11y-underline-links', underlineLinks);
    root.classList.toggle('a11y-no-motion', noMotion);
  }, [largeText, highContrast, underlineLinks, noMotion]);

  const resetAll = () => {
    setLargeText(false);
    setHighContrast(false);
    setUnderlineLinks(false);
    setNoMotion(false);
  };

  return (
    <>
      <button
        type="button"
        className="a11y-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.a11y.openAria}
        aria-expanded={open}
        title={t.a11y.title}
      >
        <Accessibility size={18} strokeWidth={1.6} />
      </button>

      {open && (
        <div className="a11y-panel" role="dialog" aria-label={t.a11y.title}>
          <div className="a11y-panel-header">
            <span className="a11y-panel-title">{t.a11y.title}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.a11y.closeAria}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>

          <button
            type="button"
            className={`a11y-option ${largeText ? 'active' : ''}`}
            onClick={() => setLargeText((v) => !v)}
          >
            {t.a11y.largeText}
          </button>
          <button
            type="button"
            className={`a11y-option ${highContrast ? 'active' : ''}`}
            onClick={() => setHighContrast((v) => !v)}
          >
            {t.a11y.highContrast}
          </button>
          <button
            type="button"
            className={`a11y-option ${underlineLinks ? 'active' : ''}`}
            onClick={() => setUnderlineLinks((v) => !v)}
          >
            {t.a11y.underlineLinks}
          </button>
          <button
            type="button"
            className={`a11y-option ${noMotion ? 'active' : ''}`}
            onClick={() => setNoMotion((v) => !v)}
          >
            {t.a11y.noMotion}
          </button>
          <button type="button" className="a11y-option" onClick={resetAll}>
            {t.a11y.reset}
          </button>

          <Link
            to="/accessibility"
            onClick={() => setOpen(false)}
            style={{
              marginTop: 6,
              fontSize: '0.9rem',
              textAlign: 'center',
              color: 'var(--sand)',
              textDecoration: 'underline',
            }}
          >
            {t.a11y.statement}
          </Link>
        </div>
      )}
    </>
  );
}
