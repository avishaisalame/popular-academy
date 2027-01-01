import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function Team() {
  const { t } = useLang();
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content courses-inner-content">
        <p className="access-eyebrow">{t.team.eyebrow}</p>
        <h1 className="regal-inner-title">{t.team.title}</h1>

        <div className="regal-prose">
          {t.team.intro.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <ul className="team-editorial-list">
          {t.team.roles.map((item) => (
            <li key={item.role} className="team-editorial-item">
              <h2 className="team-editorial-role">{item.role}</h2>
              <p className="team-editorial-note">{item.note}</p>
            </li>
          ))}
        </ul>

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
