import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

export default function LegalFooter() {
  return (
    <footer className="access-footer">
      <div className="footer-credit-row">
        <span>
          CREATED BY{' '}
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
          <span>@your_story_wedd</span>
        </a>
      </div>

      <nav className="footer-legal-row" aria-label="Legal and Accessibility">
        <Link to="/privacy">Privacy Policy</Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms">Terms of Use</Link>
        <span aria-hidden="true">·</span>
        <Link to="/accessibility">Accessibility</Link>
      </nav>
    </footer>
  );
}
