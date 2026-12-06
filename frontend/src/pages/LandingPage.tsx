import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LogOut, Menu, RotateCcw, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SpiderLogo from '../components/SpiderLogo';
import HeroSection from '../components/HeroSection';
import EventsSection from '../components/EventsSection';
import AboutSection from '../components/AboutSection';
import HighlightsSection from '../components/HighlightsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

function LandingNavigation() {
  const { user, logout, replayTransition } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const initials = (user?.firstName || user?.name || 'W').slice(0, 1).toUpperCase();

  return (
    <header className="landing-nav">
      <Link
        to="/"
        className="landing-nav-brand"
        aria-label="WebSling 2026 home"
        onClick={closeMenu}
      >
        <SpiderLogo size={42} />
        <span>
          WebSling<strong>2026</strong>
        </span>
      </Link>

      <button
        type="button"
        className="landing-nav-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="landing-nav-links"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav id="landing-nav-links" className={`landing-nav-links${menuOpen ? ' is-open' : ''}`}>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#events" onClick={closeMenu}>
          Events
        </a>
        <a href="#events" onClick={closeMenu}>
          Schedule
        </a>
        <a href="#highlights" onClick={closeMenu}>
          FAQ
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </nav>

      {user ? (
        <div className="landing-nav-actions">
          <button
            type="button"
            className="landing-nav-replay-btn"
            onClick={replayTransition}
            title="Replay 3D Intro"
            aria-label="Replay 3D Intro"
          >
            <RotateCcw size={13} />
            <span>3D Intro</span>
          </button>

          <div className="landing-nav-user-pill" aria-label={`Signed in as ${user.name}`}>
            {user.picture && !avatarFailed ? (
              <img
                src={user.picture}
                alt={user.firstName}
                className="landing-nav-avatar"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <span className="landing-nav-avatar-fallback" aria-hidden="true">
                {initials}
              </span>
            )}
            <span className="landing-nav-user-name">{user.firstName}</span>
            <button type="button" className="landing-nav-logout-btn" onClick={logout}>
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      ) : (
        <Link className="landing-nav-register" to="/auth?event=zero-shot">
          Register Now <ArrowRight size={16} />
        </Link>
      )}
    </header>
  );
}

export default function LandingPage() {
  return (
    <main>
      <LandingNavigation />
      <HeroSection />
      <EventsSection />
      <AboutSection />
      <HighlightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
