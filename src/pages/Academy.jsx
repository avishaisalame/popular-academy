import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';

export default function Academy() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">COHORT 01 · JANUARY 2027</p>
        <h1 className="regal-inner-title">The Academy.</h1>

        <ul className="regal-pill-list">
          <li>01 — Inside the working studio</li>
          <li>02 — Alongside senior photographers at live events</li>
          <li>03 — Review board at every stage</li>
          <li>04 — Work placement for qualifying graduates</li>
        </ul>

        <div className="regal-actions">
          <Link to="/courses" className="regal-btn">
            OUR COURSES
          </Link>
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
