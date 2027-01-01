import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function About() {
  const { t } = useLang();
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">{t.about.eyebrow}</p>
        <h1 className="regal-inner-title">{t.about.title}</h1>

        <div className="regal-prose">
          {t.about.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="regal-actions">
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
