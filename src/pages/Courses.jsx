import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';

const COURSES = [
  {
    num: '01',
    title: 'Foundations of Photography',
    detail: 'Mastering light, exposure, composition, and full camera control from the ground up.',
  },
  {
    num: '02',
    title: 'Professional Event Photography',
    detail: 'Our flagship studio-to-field track for luxury weddings and high-end events.',
  },
  {
    num: '03',
    title: 'Event Videography',
    detail: 'Cinematic storytelling, camera movement, live audio, and directing under pressure.',
  },
  {
    num: '04',
    title: 'AI for Short Films',
    detail: 'Next-generation AI workflows for concepting, generating, and directing short films.',
  },
  {
    num: '05',
    title: 'Event Social Media',
    detail: 'Real-time vertical storytelling, pacing, reels, and editorial social coverage.',
  },
  {
    num: '06',
    title: 'Film Photography',
    detail: 'Analog craft, 35mm & medium format workflows, metering, and timeless texture.',
  },
];

export default function Courses() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content courses-inner-content">
        <p className="access-eyebrow">POPULAR ACADEMY · PROGRAMS</p>
        <h1 className="regal-inner-title">Our Courses.</h1>

        <ul className="courses-editorial-list">
          {COURSES.map((course) => (
            <li key={course.num} className="course-editorial-item">
              <span className="course-editorial-num">{course.num}</span>
              <div className="course-editorial-body">
                <h2 className="course-editorial-title">{course.title}</h2>
                <p className="course-editorial-detail">{course.detail}</p>
              </div>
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
