import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAccessClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById('access');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#access');
    }
  };

  return (
    <header className="minimal-header">
      <Link to="/" className="minimal-brand">
        POPULAR PHOTOGRAPHY
      </Link>

      <a href="#access" className="minimal-link" onClick={handleAccessClick}>
        ACCESS
      </a>
    </header>
  );
}
