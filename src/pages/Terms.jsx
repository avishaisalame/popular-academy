import React from 'react';
import { Link } from 'react-router-dom';
import LegalFooter from '../components/LegalFooter';
import { MOTION_PHOTO } from '../constants/media';

export default function Terms() {
  return (
    <main className="regal-inner-page" id="main-content">
      <img src={MOTION_PHOTO} alt="" aria-hidden="true" className="access-bg-blur" />
      <div className="film-grain" />

      <div className="regal-inner-content legal-align">
        <p className="access-eyebrow" style={{ textAlign: 'start' }}>
          LEGAL · TERMS &amp; CONDITIONS
        </p>
        <h1 className="regal-inner-title">Terms of Use</h1>

        <div className="regal-prose">
          <p>
            Welcome to the website of POPULAR | Academy of Photography, created and operated by
            Your Wedding Story Ltd. (יור וודינג סטורי בע&quot;מ, Company No. 516524774, 184
            Dizengoff St, Tel Aviv, Israel). Use of this website constitutes acceptance of these
            Terms of Use.
          </p>

          <h2>1. Informational Purpose &amp; Selective Admission</h2>
          <p>
            Content presented on this website is for general informational purposes only and does
            not constitute a binding offer. Submitting an application does not guarantee
            admission. Admission is subject to portfolio review, personal interview, seat
            availability, and execution of a separate written Student Agreement.
          </p>

          <h2>2. Training Standards, Review Board &amp; Work Placement</h2>
          <p>
            Advancement between training stages and eligibility for post-graduation work
            opportunities are strictly conditional upon meeting the professional and artistic
            standards of the Academy&apos;s Review Board and the terms set forth in the signed
            Student Agreement. Starting the program does not guarantee completion or employment.
          </p>

          <h2>3. Consumer Protection &amp; Cancellation</h2>
          <p>
            Full pricing, schedule, cancellation, and refund terms are provided transparently in
            writing prior to enrollment, in full compliance with the Israeli Consumer Protection
            Law, 5741-1981 and the Consumer Protection (Transaction Cancellation) Regulations,
            5771-2010.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All trademarks, designs, layouts, copy, and visual works displayed on this website are
            the exclusive property of Your Wedding Story Ltd. / POPULAR or their respective rights
            holders and may not be copied, reproduced, or distributed without prior written
            permission.
          </p>

          <h2>5. Governing Law &amp; Jurisdiction</h2>
          <p>
            These Terms are governed exclusively by the laws of the State of Israel. Any dispute
            shall be subject to the exclusive jurisdiction of the competent courts of Tel Aviv-Jaffa.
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
