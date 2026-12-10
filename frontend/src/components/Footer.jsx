import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SpiderLogo from './SpiderLogo';

export default function Footer() {
  const navigate = useNavigate();
  const { user, replayTransition } = useAuth();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <SpiderLogo size={46} variant="dark" />
            <div>
              <div className="footer-brand-title">
                Web<span>Sling</span> 2026
              </div>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                Presented by Department of CSE-B • Code • Create • Compete
              </p>
            </div>
          </div>

          <div className="footer-links">
            <button type="button" className="footer-link-btn" onClick={() => scrollToSection('events')}>
              Events
            </button>
            <button type="button" className="footer-link-btn" onClick={() => scrollToSection('about')}>
              About
            </button>
            {user ? (
              <button type="button" className="footer-link-btn" onClick={replayTransition}>
                Replay 3D Intro
              </button>
            ) : (
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigate('/auth?event=zero-shot')}
              >
                Portal Login
              </button>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CSE-B Technical Symposium. All rights reserved.</span>
          <span>Crafted for WebSling 2026 • ZERO SHOT • SPECTELEPATHY • AUTOOPS</span>
        </div>
      </div>
    </footer>
  );
}
