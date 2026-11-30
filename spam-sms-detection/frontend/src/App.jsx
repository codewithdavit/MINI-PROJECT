// SpamShield AI — Main App
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import HomePage from './components/HomePage';
import PredictPage from './components/PredictPage';
import HistoryPage from './components/HistoryPage';
import DashboardPage from './components/DashboardPage';
import ChatBot from './components/ChatBot';
import './App.css';

// ── Social link config ────────────────────────────────────────────────────────
// Replace the placeholder strings with your real profile URLs.
const SOCIAL_LINKS = {
  github:    'https://github.com/',        // TODO: replace with your GitHub URL
  linkedin:  'https://linkedin.com/',      // TODO: replace with your LinkedIn URL
  instagram: 'https://instagram.com/',     // TODO: replace with your Instagram URL
  twitter:   'https://x.com/',            // TODO: replace with your X / Twitter URL
};

// Contact email — configurable here or via VITE_CONTACT_EMAIL env var
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@spamshieldai.example.com';

// ── SVG Social Icons ─────────────────────────────────────────────────────────
const IconGitHub = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const IconInstagram = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const IconX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

// ── Logo SVG (shared) ─────────────────────────────────────────────────────────
const ShieldLogo = ({ size = 32, gradientId = 'navLogoGrad' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className="logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#67E8F9"/>
        <stop offset="100%" stopColor="#4FD1C7"/>
      </linearGradient>
    </defs>
    <path d="M16 2 L26 6 L26 16 Q26 24 16 30 Q6 24 6 16 L6 6 Z" fill={`url(#${gradientId})`}/>
    <circle cx="16" cy="12" r="3" fill="rgba(11,18,32,.85)"/>
    <path d="M12 18 L14 20 L20 14" stroke="rgba(11,18,32,.85)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Navigation ────────────────────────────────────────────────────────────────
const Navigation = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const active = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const close = () => setMobileOpen(false);

  return (
    <header className="app-header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="brand" onClick={close} aria-label="SpamShield AI home">
            <ShieldLogo size={32} gradientId="navLogoGrad" />
            <h1 className="brand-name">SpamShield AI</h1>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {[
              { to: '/',          label: 'Home' },
              { to: '/detect',    label: 'Detect SMS' },
              { to: '/dashboard', label: 'Dashboard' },
              { to: '/history',   label: 'History' },
              { to: '/assistant', label: 'AI Assistant' },
              { to: '/about',     label: 'About Us' },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className={`nav-link${active(to) ? ' active' : ''}`}>
                {label}
              </Link>
            ))}
          </nav>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span/><span/><span/>
          </button>
        </div>

        <nav className={`mobile-nav${mobileOpen ? ' open' : ''}`} aria-label="Mobile navigation">
          {[
            { to: '/',          label: 'Home' },
            { to: '/detect',    label: 'Detect SMS' },
            { to: '/dashboard', label: 'Dashboard' },
            { to: '/history',   label: 'History' },
            { to: '/assistant', label: 'AI Assistant' },
            { to: '/about',     label: 'About Us' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} className={`nav-link${active(to) ? ' active' : ''}`} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

// ── Placeholder for unbuilt pages ─────────────────────────────────────────────
const PlaceholderPage = ({ title, description }) => (
  <div className="container">
    <div className="page">
      <div className="placeholder-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <Link to="/detect" className="btn btn-primary">Try SMS Detection</Link>
      </div>
    </div>
  </div>
);

// ── Footer ────────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="app-footer">
    <div className="container">
      <div className="footer-content">

        {/* Column 1 — Brand */}
        <div className="footer-brand">
          <div className="footer-logo-row">
            <ShieldLogo size={28} gradientId="footerLogoGrad" />
            <h3>SpamShield AI</h3>
          </div>
          <p className="footer-description">
            Advanced machine learning protection for your SMS messages.
            Built with React, Express, FastAPI, and MongoDB as a college AI/ML mini project.
          </p>
          <div className="footer-social">
            <a href={SOCIAL_LINKS.github}    target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <IconGitHub />
            </a>
            <a href={SOCIAL_LINKS.linkedin}  target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <IconLinkedIn />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <IconInstagram />
            </a>
            <a href={SOCIAL_LINKS.twitter}   target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X (Twitter)">
              <IconX />
            </a>
          </div>
        </div>

        {/* Column 2 — Product */}
        <div className="footer-column">
          <h4>Product</h4>
          <Link to="/detect">SMS Detection</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/history">History</Link>
        </div>

        {/* Column 3 — Resources */}
        <div className="footer-column">
          <h4>Resources</h4>
          <Link to="/assistant">AI Assistant</Link>
          <Link to="/about">About Us</Link>
          <Link to="/">FAQ</Link>
        </div>

        {/* Column 4 — Contact Us (in footer, no separate page) */}
        <div className="footer-column">
          <h4>Contact Us</h4>
          <div className="footer-contact-detail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="footer-contact-detail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
            </svg>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">GitHub Repository</a>
          </div>
          <div className="footer-contact-detail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>College AI/ML Mini Project</span>
          </div>
        </div>

      </div>{/* /footer-content */}

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SpamShield AI. All rights reserved.</p>
        <p>Built with React · Express · FastAPI · MongoDB · Scikit-learn</p>
      </div>
    </div>
  </footer>
);

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />

        <main className="app-main">
          <Routes>
            <Route path="/"          element={<HomePage />} />
            <Route path="/detect"    element={<PredictPage />} />
            <Route path="/history"   element={<HistoryPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/assistant" element={
              <PlaceholderPage
                title="AI Cybersecurity Assistant"
                description="Ask me about spam SMS, phishing, and security best practices. Use the chat button in the bottom-right corner to start a conversation."
              />
            }/>
            <Route path="/about" element={
              <PlaceholderPage
                title="About SpamShield AI"
                description="A college AI/ML mini project demonstrating spam SMS detection using TF-IDF and Multinomial Naive Bayes, integrated with a full MERN + FastAPI stack."
              />
            }/>
            {/* /contact removed — Contact Us is now in the footer */}
          </Routes>
        </main>

        <Footer />

        {/* Floating chatbot — rendered at root level so it overlays all pages */}
        <ChatBot />
      </div>
    </Router>
  );
}

export default App;
