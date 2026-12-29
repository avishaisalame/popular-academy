import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';

export default function Location() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">ISRAEL · STUDIO LOCATION</p>
        <h1 className="regal-inner-title">
          184 Dizengoff St
          <br />
          Tel Aviv
        </h1>

        <div className="regal-prose">
          <p>Visits and interviews are by private invitation only.</p>
        </div>

        <div className="regal-actions">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dizengoff+184+Tel+Aviv"
            target="_blank"
            rel="noopener noreferrer"
            className="regal-btn"
          >
            OPEN IN MAPS
          </a>
          <Link to="/#access" className="regal-btn">
            REQUEST ACCESS
          </Link>
          <Link to="/" className="regal-btn subtle">
            RETURN
          </Link>
        </div>
      </div>

      <LegalFooter />
    </main>
  );
}
