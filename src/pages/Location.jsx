import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function Location() {
  const { t } = useLang();
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">{t.location.eyebrow}</p>
        <h1 className="regal-inner-title">
          {t.location.line1}
          <br />
          {t.location.line2}
        </h1>

        <div className="regal-prose">
          <p>{t.location.note}</p>
        </div>

        <div className="regal-actions">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dizengoff+184+Tel+Aviv"
            target="_blank"
            rel="noopener noreferrer"
            className="regal-btn"
          >
            {t.location.openMaps}
          </a>
          <Link to="/#access" className="regal-btn">
            {t.common.requestAccess}
          </Link>
          <Link to="/" className="regal-btn subtle">
            {t.common.returnHome}
          </Link>
        </div>
      </div>

      <LegalFooter />
    </main>
  );
}
