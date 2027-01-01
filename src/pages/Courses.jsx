import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';
import { useLang } from '../context/LangContext';

export default function Courses() {
  const { t } = useLang();
  const [activeId, setActiveId] = useState(null);

  const activeCourse = activeId ? t.courses.items.find((c) => c.id === activeId) : null;

  useEffect(() => {
    if (!activeId) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId]);

  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content courses-inner-content">
        <p className="access-eyebrow">{t.courses.eyebrow}</p>
        <h1 className="regal-inner-title">{t.courses.title}</h1>

        <ul className="courses-editorial-list">
          {t.courses.items.map((course) => (
            <li key={course.id} className="course-editorial-item">
              <button
                type="button"
                className="course-editorial-trigger"
                onClick={() => setActiveId(course.id)}
              >
                {course.title}
              </button>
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

      {activeCourse && (
        <div
          className="course-doc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-doc-title"
          onClick={() => setActiveId(null)}
        >
          <article className="course-doc-sheet" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="course-doc-close"
              onClick={() => setActiveId(null)}
              aria-label={t.courses.closeAria}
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
                onClick={() => setActiveId(null)}
              >
                {t.common.requestAccess}
              </Link>
              <button
                type="button"
                className="regal-btn"
                onClick={() => setActiveId(null)}
              >
                {t.courses.close}
              </button>
            </div>
          </article>
        </div>
      )}

      <LegalFooter />
    </main>
  );
}
