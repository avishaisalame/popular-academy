import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';

export default function About() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content">
        <p className="access-eyebrow">POPULAR · ABOUT</p>
        <h1 className="regal-inner-title">Not for everyone.</h1>

        <div className="regal-prose">
          <p>
            A training track for event photographers. We don&apos;t teach you how to use a camera.
            We teach you how to see an event: where to stand, when to wait, and what is happening
            in the room a moment before it happens.
          </p>
          <p>
            You learn from the inside. In the offices of a working photography company, and at the
            events themselves, alongside an experienced photographer. You don&apos;t shoot in their
            place. You learn next to them.
          </p>
          <p>
            An event is more than couple portraits and a chuppah. You learn to read it: when to
            lead, and when to step aside and let the moment happen.
          </p>
          <p>
            Every stage ends with a review board. Those who meet the standard move on. Not everyone
            who starts will finish. Those who finish get work. Guaranteed, subject to the studio
            agreement and review board standards.
          </p>
        </div>

        <div className="regal-actions">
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
