import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function Academy() {
  const { t } = useLang();
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">{t.academy.eyebrow}</p>
        <h1 className="regal-inner-title">{t.academy.title}</h1>

        <ul className="regal-pill-list">
          {t.academy.pillars.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="regal-actions">
          <Link to="/courses" className="regal-btn">
            {t.academy.ourCourses}
          </Link>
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
