import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';

const COURSES = [
  {
    id: 'foundations',
    title: 'Foundations of Photography',
    eyebrow: 'PROGRAM BRIEF',
    summary: [
      'A focused studio foundation built for emerging photographers ready to master the craft from the ground up.',
      'We cover manual exposure, reading natural and artificial light, editorial composition, lens language, and decisive framing — transforming technical control into visual instinct.',
    ],
  },
  {
    id: 'event-photography',
    title: 'Professional Event Photography',
    eyebrow: 'FLAGSHIP PROGRAM',
    summary: [
      'Our signature studio-to-field track for luxury weddings and high-end events, taught directly from the working house of Your Story Wedd.',
      'From pre-event creative direction and high-pressure live coverage to culling, monochrome & editorial grading, and real event shadowing alongside senior photographers.',
    ],
  },
  {
    id: 'event-videography',
    title: 'Event Videography',
    eyebrow: 'PROGRAM BRIEF',
    summary: [
      'Cinematic event filmmaking built around emotion, rhythm, and understated elegance rather than formulas.',
      'Covers intentional camera movement, lighting in shifting venues, clean live audio, directing couples effortlessly, and crafting timeless wedding films.',
    ],
  },
  {
    id: 'ai-short-films',
    title: 'AI for Short Films',
    eyebrow: 'PROGRAM BRIEF',
    summary: [
      'A forward-looking creative lab exploring next-generation AI cinema tools for visual artists and directors.',
      'Learn concept development, visual consistency, AI generation pipelines, pacing, sound design, and directing original short films with a luxury editorial eye.',
    ],
  },
  {
    id: 'event-social',
    title: 'Event Social Media',
    eyebrow: 'PROGRAM BRIEF',
    summary: [
      'Real-time editorial content creation designed specifically for modern luxury weddings and live productions.',
      'Master vertical framing, behind-the-scenes storytelling, rapid on-site editing, musical pacing, and delivering elevated reels with immediate impact.',
    ],
  },
  {
    id: 'film-photography',
    title: 'Film Photography',
    eyebrow: 'PROGRAM BRIEF',
    summary: [
      'An intimate return to analog craft — slowing down to make every frame deliberate and unmistakable.',
      'Hands-on guidance in 35mm and medium format cameras, film stocks, light metering, flash on film, and integrating authentic analog texture into event work.',
    ],
  },
];

export default function Courses() {
  const [activeCourse, setActiveCourse] = useState(null);

  useEffect(() => {
    if (!activeCourse) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCourse(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCourse]);

  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content courses-inner-content">
        <p className="access-eyebrow">POPULAR ACADEMY · PROGRAMS</p>
        <h1 className="regal-inner-title">Our Courses.</h1>

        <ul className="courses-editorial-list">
          {COURSES.map((course) => (
            <li key={course.id} className="course-editorial-item">
              <button
                type="button"
                className="course-editorial-trigger"
                onClick={() => setActiveCourse(course)}
              >
                {course.title}
              </button>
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

      {activeCourse && (
        <div
          className="course-doc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-doc-title"
          onClick={() => setActiveCourse(null)}
        >
          <article className="course-doc-sheet" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="course-doc-close"
              onClick={() => setActiveCourse(null)}
              aria-label="Close course brief"
            >
              <X size={20} strokeWidth={1.4} />
            </button>

            <p className="access-eyebrow">{activeCourse.eyebrow}</p>
            <h2 id="course-doc-title" className="course-doc-title">
              {activeCourse.title}
            </h2>

            <div className="course-doc-body">
              {activeCourse.summary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="regal-actions">
              <Link
                to="/#access"
                className="regal-btn"
                onClick={() => setActiveCourse(null)}
              >
                REQUEST ACCESS
              </Link>
              <button
                type="button"
                className="regal-btn subtle"
                onClick={() => setActiveCourse(null)}
              >
                CLOSE
              </button>
            </div>
          </article>
        </div>
      )}

      <LegalFooter />
    </main>
  );
}
