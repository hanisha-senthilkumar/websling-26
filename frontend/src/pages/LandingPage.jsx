import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SpiderLogo from '../components/SpiderLogo';
import HeroSection from '../components/HeroSection';
import EventsSection from '../components/EventsSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

function LandingNavigation() {
  return (
    <header className="landing-nav">
      <Link to="/" className="landing-nav-brand" aria-label="WebSling 2026 home">
        <SpiderLogo size={42} />
        <span>WebSling<strong>2026</strong></span>
      </Link>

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
      <Footer />
    </main>
  );
}
