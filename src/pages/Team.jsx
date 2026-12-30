import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';

const ROLES = [
  {
    role: 'Founders & Creative Direction',
    note: 'The visual eye and creative leadership behind Your Story Wedd — shaping every cohort, critique, and editorial standard.',
  },
  {
    role: 'Senior Event Photographers',
    note: 'Active luxury wedding and event photographers shooting live productions every week — teaching from the field, never from theory.',
  },
  {
    role: 'Cinema, AI & Film Mentors',
    note: 'Working directors, analog film artists, and social storytellers guiding each specialized track with hands-on precision.',
  },
];

export default function Team() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content courses-inner-content">
        <p className="access-eyebrow">POPULAR ACADEMY · FACULTY</p>
        <h1 className="regal-inner-title">The Team.</h1>

        <div className="regal-prose">
          <p>
            POPULAR Academy is led by the working photographers, directors, and creative minds of
            Your Story Wedd.
          </p>
          <p>
            No detached lecturers — every mentor is actively shooting Israel&apos;s leading weddings
            and luxury events, bringing real-world judgment, composure, and craft directly into the
            studio.
          </p>
        </div>

        <ul className="team-editorial-list">
          {ROLES.map((item) => (
            <li key={item.role} className="team-editorial-item">
              <h2 className="team-editorial-role">{item.role}</h2>
              <p className="team-editorial-note">{item.note}</p>
            </li>
          ))}
        </ul>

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
