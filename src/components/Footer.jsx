import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{ marginBottom: 18, color: '#fff' }}>
              <span>POPULAR</span>
              <span className="nav-brand-divider" />
              <span>ACADEMY OF PHOTOGRAPHY</span>
            </div>
            <p
              style={{
                maxWidth: 360,
                color: 'rgba(244, 241, 236, 0.72)',
                fontSize: '0.92rem',
                lineHeight: 1.65,
                marginBottom: 28,
              }}
            >
              {t.footer.tagline}
            </p>
            <div className="brand-swatches" aria-hidden="true">
              <span className="swatch-quarter sand" />
              <span className="swatch-quarter charcoal" />
              <span
                className="swatch-quarter obsidian"
                style={{ border: '1px solid rgba(255,255,255,0.22)' }}
              />
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.navTitle}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">{t.nav.home}</Link>
              </li>
              <li>
                <Link to="/about">{t.nav.about}</Link>
              </li>
              <li>
                <Link to="/track">{t.nav.track}</Link>
              </li>
              <li>
                <Link to="/portfolio">{t.nav.portfolio}</Link>
              </li>
              <li>
                <Link to="/apply">{t.nav.apply}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.contactTitle}</h4>
            <ul className="footer-links">
              <li>EMAIL — academy@popular.co.il</li>
              <li>PHONE — +972 (0)50-000-0000</li>
              <li>WHATSAPP — +972 (0)50-000-0000</li>
              <li>INSTAGRAM — @popular.academy</li>
              <li>ADDRESS — Tel Aviv, Israel</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>JANUARY 2027</span>
        </div>
      </div>
    </footer>
  );
}
