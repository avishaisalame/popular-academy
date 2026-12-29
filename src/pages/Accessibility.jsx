import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';

export default function Accessibility() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content legal-align">
        <p className="access-eyebrow" style={{ textAlign: 'start' }}>
          ISRAELI STANDARD SI 5568 · WCAG 2.1 AA
        </p>
        <h1 className="regal-inner-title">Accessibility Statement</h1>

        <div className="regal-prose">
          <p>
            POPULAR | Academy of Photography, operated by Your Wedding Story Ltd. (יור וודינג סטורי
            בע&quot;מ, Company No. 516524774), is committed to ensuring digital and physical
            accessibility for people with disabilities, in accordance with the Israeli Equal Rights
            for Persons with Disabilities Regulations (Service Accessibility Adjustments),
            5773-2013, and Israeli Standard SI 5568 (WCAG 2.1 Level AA).
          </p>

          <h2>1. Website Accessibility Features</h2>
          <p>
            This website supports keyboard navigation, semantic landmark structure, skip-to-content
            navigation, clear focus indicators, alternative text for meaningful media, and a
            built-in Accessibility Menu (available via the icon at the bottom-left corner) offering
            text enlargement, high-contrast mode, link underlining, and reduced motion.
          </p>

          <h2>2. Physical Studio Accessibility — 184 Dizengoff St, Tel Aviv</h2>
          <p>
            Visits and meetings are by prior appointment only.
            <br />
            • Entrance: Step-free accessible entrance directly from the street.
            <br />
            • Floors &amp; Lecture Area: There is no elevator on the premises. The mezzanine level
            is fully accessible without stairs. Lectures take place one floor above the mezzanine
            (accessible via stairs). For participants who have difficulty using stairs, dedicated
            accessible seating is available on the step-free mezzanine with full lecture audio and a
            dedicated display screen showing the lecture live.
            <br />
            • Parking: There is no adjacent disabled parking at the studio.
            <br />
            • Restrooms: There are no restrooms inside the studio premises; an accessible restroom
            is available at the adjacent café.
            <br />
            • Personal Assistance &amp; Additional Accommodations: Additional accommodations can be
            coordinated in advance with our Accessibility Coordinator. If any part of an activity is
            not accessible to a participant with a disability, the Company will assign a dedicated
            personal representative to deliver the material directly.
          </p>

          <h2>3. Accessibility Coordinator &amp; Contact</h2>
          <p>
            If you encounter any accessibility barrier or wish to coordinate personal
            accommodations, please contact our Accessibility Coordinator:
            <br />
            Name: Shay Buzaglo (שי בוזגלו)
            <br />
            Company: Your Wedding Story Ltd. (ח.פ. 516524774) — 184 Dizengoff St, Tel Aviv
            <br />
            Phone / WhatsApp / SMS:{' '}
            <a href="tel:+972507817702" style={{ textDecoration: 'underline' }}>
              050-7817702
            </a>
            <br />
            Email:{' '}
            <a href="mailto:info@yourstory.co.il" style={{ textDecoration: 'underline' }}>
              info@yourstory.co.il
            </a>
          </p>

          <p style={{ fontSize: '1rem', color: 'var(--white-muted)' }}>
            Last updated: December 2026
          </p>
        </div>

        <div className="regal-actions" style={{ justifyContent: 'flex-start' }}>
          <Link to="/" className="regal-btn">
            RETURN HOME
          </Link>
        </div>
      </div>

      <LegalFooter />
    </main>
  );
}
