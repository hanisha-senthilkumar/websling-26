import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  User
} from 'lucide-react';
import { EVENTS_DATA, findEventBySlug } from '../data/eventsData';
import { useAuth } from '../context/AuthContext';
import SpiderLogo from '../components/SpiderLogo';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, login, signup, logout, selectedEventSlug, setSelectedEventSlug } = useAuth();

  const urlEvent = searchParams.get('event');
  const stateEvent = location.state?.eventSlug;
  const resolvedSlug = urlEvent || stateEvent || selectedEventSlug || EVENTS_DATA[0].slug;
  const targetEvent = findEventBySlug(resolvedSlug) || EVENTS_DATA[0];

  useEffect(() => {
    setSelectedEventSlug(targetEvent.slug);
    if (urlEvent !== targetEvent.slug) {
      setSearchParams({ event: targetEvent.slug }, { replace: true });
    }
  }, [targetEvent.slug, urlEvent, setSelectedEventSlug, setSearchParams]);

  const [mode, setMode] = useState('signup'); // 'login' | 'signup'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleEventSwitch = (slug) => {
    setSelectedEventSlug(slug);
    setSearchParams({ event: slug });
  };

  const validate = () => {
    if (mode === 'signup' && fullName.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (mode === 'signup' && phone.trim() && !/^[0-9+\-\s]{7,18}$/.test(phone.trim())) {
      return 'Please enter a valid phone number.';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    if (mode === 'signup' && password !== confirmPassword) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const validationErr = validate();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email: email.trim(), password });
      } else {
        await signup({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          college: college.trim(),
          password
        });
      }
      navigate(`/register/${targetEvent.slug}`, {
        replace: true,
        state: { eventSlug: targetEvent.slug, eventTitle: targetEvent.title }
      });
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="subpage-shell">
      <div className="subpage-topbar">
        <button type="button" className="back-link-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={16} />
          <span>Back to WebSling 2026</span>
        </button>

        <div className="selected-event-pill">
          <ShieldCheck size={16} color="#ff1e42" />
          <span>
            Selected Event: {targetEvent.code} — {targetEvent.title}
          </span>
        </div>
      </div>

      <motion.div
        className="auth-card-container"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="auth-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <SpiderLogo size={54} variant="hero" />
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#e11d48',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em'
                }}
              >
                WebSling 2026 Portal
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 800 }}>
                {user ? 'Account Ready' : mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
              </h1>
            </div>
          </div>

          <div className="field-group" style={{ marginBottom: 12 }}>
            <label className="field-label" htmlFor="auth-event-select">
              Target Registration Track
            </label>
            <select
              id="auth-event-select"
              className="field-select"
              value={targetEvent.slug}
              onChange={(e) => handleEventSwitch(e.target.value)}
            >
              {EVENTS_DATA.map((ev) => (
                <option key={ev.slug} value={ev.slug}>
                  {ev.code} – {ev.title}
                </option>
              ))}
            </select>
          </div>

          {user ? (
            <div style={{ marginTop: 18 }}>
              <div className="status-banner status-banner--success">
                <ShieldCheck size={18} />
                <span>
                  Signed in as <strong>{user.fullName}</strong> ({user.email})
                </span>
              </div>

              <button
                type="button"
                className="btn-primary-red"
                onClick={() =>
                  navigate(`/register/${targetEvent.slug}`, {
                    state: { eventSlug: targetEvent.slug, eventTitle: targetEvent.title }
                  })
                }
              >
                <span>Continue to {targetEvent.title} Registration</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="btn-outline-dark"
                style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '11px 16px' }}
                onClick={logout}
              >
                <LogOut size={15} />
                <span>Use a Different Account</span>
              </button>
            </div>
          ) : (
            <>
              <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  className={`auth-tab ${mode === 'signup' ? 'auth-tab--active' : ''}`}
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={`auth-tab ${mode === 'login' ? 'auth-tab--active' : ''}`}
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                >
                  Log In
                </button>
              </div>

              {error && (
                <div className="status-banner status-banner--error" role="alert">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {mode === 'signup' && (
                  <div className="field-group">
                    <label className="field-label" htmlFor="auth-fullname">
                      Full Name *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User
                        size={16}
                        color="#64748b"
                        style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                      />
                      <input
                        id="auth-fullname"
                        type="text"
                        className="field-input"
                        style={{ paddingLeft: 38 }}
                        placeholder="Peter Parker"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label" htmlFor="auth-email">
                    Email Address *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail
                      size={16}
                      color="#64748b"
                      style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      id="auth-email"
                      type="email"
                      className="field-input"
                      style={{ paddingLeft: 38 }}
                      placeholder="you@college.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div className="form-grid-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="auth-phone">
                        Phone Number
                      </label>
                      <input
                        id="auth-phone"
                        type="tel"
                        className="field-input"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="auth-college">
                        College / Institution
                      </label>
                      <input
                        id="auth-college"
                        type="text"
                        className="field-input"
                        placeholder="Your College Name"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label" htmlFor="auth-password">
                    Password *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock
                      size={16}
                      color="#64748b"
                      style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      id="auth-password"
                      type="password"
                      className="field-input"
                      style={{ paddingLeft: 38 }}
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div className="field-group">
                    <label className="field-label" htmlFor="auth-confirm-password">
                      Confirm Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Lock
                        size={16}
                        color="#64748b"
                        style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                      />
                      <input
                        id="auth-confirm-password"
                        type="password"
                        className="field-input"
                        style={{ paddingLeft: 38 }}
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                <button type="submit" className="btn-primary-red" disabled={submitting}>
                  <span>
                    {submitting
                      ? 'Authenticating...'
                      : mode === 'signup'
                        ? `Sign Up & Continue to ${targetEvent.title}`
                        : `Log In & Continue to ${targetEvent.title}`}
                  </span>
                  <ArrowRight size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
