import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from './context/LangContext';
import Navbar from './components/Navbar';
import AccessibilityMenu from './components/AccessibilityMenu';
import Home from './pages/Home';
import About from './pages/About';
import Academy from './pages/Academy';
import Courses from './pages/Courses';
import Team from './pages/Team';
import Location from './pages/Location';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Accessibility from './pages/Accessibility';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { t } = useLang();
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academy" element={<Academy />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/team" element={<Team />} />
        <Route path="/location" element={<Location />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/accessibility" element={<Accessibility />} />
      </Routes>
      <AccessibilityMenu />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  );
}
