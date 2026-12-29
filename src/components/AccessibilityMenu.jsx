import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, X } from 'lucide-react';

export default function AccessibilityMenu() {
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
        aria-label="Accessibility Menu"
        aria-expanded={open}
        title="Accessibility"
      >
        <Accessibility size={18} strokeWidth={1.6} />
      </button>

      {open && (
        <div className="a11y-panel" role="dialog" aria-label="Accessibility Options">
          <div className="a11y-panel-header">
            <span className="a11y-panel-title">Accessibility</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Accessibility Menu"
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
            Larger Text
          </button>
          <button
            type="button"
            className={`a11y-option ${highContrast ? 'active' : ''}`}
            onClick={() => setHighContrast((v) => !v)}
          >
            High Contrast
          </button>
          <button
            type="button"
            className={`a11y-option ${underlineLinks ? 'active' : ''}`}
            onClick={() => setUnderlineLinks((v) => !v)}
          >
            Underline Links
          </button>
          <button
            type="button"
            className={`a11y-option ${noMotion ? 'active' : ''}`}
            onClick={() => setNoMotion((v) => !v)}
          >
            Reduce Motion
          </button>
          <button type="button" className="a11y-option" onClick={resetAll}>
            Reset Preferences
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
            Full Accessibility Statement
          </Link>
        </div>
      )}
    </>
  );
}
