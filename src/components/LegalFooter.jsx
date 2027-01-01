import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function LegalFooter() {
  const { t } = useLang();
  return (
    <footer className="access-footer">
      <div className="footer-credit-row">
        <span>
          {t.footer.createdBy}{' '}
          <a
            href="https://www.instagram.com/your_story_wedd/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit-link"
          >
            YOUR STORY WEDD
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <a
          href="https://www.instagram.com/your_story_wedd/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-ig-link"
          aria-label="Your Story Wedd on Instagram"
        >
          <Instagram size={14} strokeWidth={1.6} />
          <span dir="ltr">@your_story_wedd</span>
        </a>
      </div>

      <nav className="footer-legal-row" aria-label="Legal and Accessibility">
        <Link to="/privacy">{t.footer.privacy}</Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms">{t.footer.terms}</Link>
        <span aria-hidden="true">·</span>
        <Link to="/accessibility">{t.footer.accessibility}</Link>
      </nav>
    </footer>
  );
}
