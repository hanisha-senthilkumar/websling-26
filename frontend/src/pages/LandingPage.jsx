import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import SpiderLogo from '../components/SpiderLogo';
import HeroSection from '../components/HeroSection';
import EventsSection from '../components/EventsSection';
import AboutSection from '../components/AboutSection';
import HighlightsSection from '../components/HighlightsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

function LandingNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="landing-nav">
      <Link to="/" className="landing-nav-brand" aria-label="WebSling 2026 home" onClick={closeMenu}>
        <SpiderLogo size={42} />
        <span>WebSling<strong>2026</strong></span>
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
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#events" onClick={closeMenu}>Events</a>
        <a href="#events" onClick={closeMenu}>Schedule</a>
        <a href="#highlights" onClick={closeMenu}>FAQ</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <Link className="landing-nav-register" to="/auth?event=zero-shot">
        Register Now <ArrowRight size={16} />
      </Link>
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
