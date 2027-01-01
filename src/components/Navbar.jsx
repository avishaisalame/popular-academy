import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLang();

  const handleAccessClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById('access');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#access');
    }
  };

  return (
    <header className="minimal-header" dir="ltr">
      <Link to="/" className="minimal-brand">
        {t.nav.brand}
      </Link>

      <div className="minimal-controls">
        <div
          className={`lang-capsule ${lang === 'he' ? 'is-he' : 'is-en'}`}
          role="group"
          aria-label="Language"
        >
          <span className="lang-capsule-thumb" aria-hidden="true" />
          <button
            type="button"
            className={`lang-capsule-opt ${lang === 'en' ? 'active' : ''}`}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-capsule-opt ${lang === 'he' ? 'active' : ''}`}
            onClick={() => setLang('he')}
            aria-pressed={lang === 'he'}
          >
            עב
          </button>
        </div>

        <a href="#access" className="minimal-link" onClick={handleAccessClick}>
          {t.nav.access}
        </a>
      </div>
    </header>
  );
}
