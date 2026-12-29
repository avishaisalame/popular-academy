import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { HERO_PHOTO } from '../constants/media';

export default function Privacy() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={HERO_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content legal-align">
        <p className="access-eyebrow" style={{ textAlign: 'start' }}>
          LEGAL · ISRAELI PRIVACY PROTECTION LAW
        </p>
        <h1 className="regal-inner-title">Privacy Policy</h1>

        <div className="regal-prose">
          <p>
            This Privacy Policy describes how POPULAR | Academy of Photography, operated by Your
            Wedding Story Ltd. (יור וודינג סטורי בע&quot;מ, Company No. 516524774, located at 184
            Dizengoff St, Tel Aviv, Israel), collects, uses, and protects personal information
            submitted through this website, in accordance with the Israeli Protection of Privacy
            Law, 5741-1981 (including Amendment 13) and Section 30A of the Communications Law
            (Anti-Spam).
          </p>

          <h2>1. Information Collected</h2>
          <p>
            When you voluntarily submit an application via the website, we collect only the details
            you provide: your full name, phone number, and Instagram handle or portfolio link. You
            are under no legal obligation to provide this information; providing it is voluntary
            and necessary solely to evaluate your application.
          </p>

          <h2>2. Purpose of Use &amp; Communications</h2>
          <p>
            Your information is used strictly to review your candidacy for the Academy, coordinate
            interviews, and respond to your inquiry. By checking the consent box on the form, you
            expressly consent to be contacted via phone, WhatsApp, or email regarding your
            application. We do not sell, rent, or trade your personal data to third parties.
          </p>

          <h2>3. Data Security &amp; Retention</h2>
          <p>
            We apply reasonable technical and organizational safeguards to protect your data
            against unauthorized access. Information is retained only as long as necessary for
            admissions processing or as required by Israeli law.
          </p>

          <h2>4. Your Rights (Access, Correction &amp; Deletion)</h2>
          <p>
            Under Israeli law, you have the right to inspect personal information held about you
            and to request its correction or deletion at any time by contacting us at{' '}
            <a href="mailto:info@yourstory.co.il" style={{ textDecoration: 'underline' }}>
              info@yourstory.co.il
            </a>{' '}
            or phone/WhatsApp{' '}
            <a href="tel:+972507817702" style={{ textDecoration: 'underline' }}>
              050-7817702
            </a>
            .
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
