import { useEffect, useState, type FormEvent } from 'react';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { motion } from 'framer-motion';
import { AlertCircle, Terminal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SpiderLogo from './SpiderLogo';

type AuthMode = 'signup' | 'login';

function ScallopedCornerWeb({ variant }: { variant: 'top-left' | 'bottom-right' }) {
  const isBottomRight = variant === 'bottom-right';
  return (
    <svg
      className={isBottomRight ? 'auth-gate-scallop-br' : 'auth-gate-scallop-tl'}
      viewBox="0 0 500 500"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#C8102E" strokeWidth="5.5" strokeLinecap="round">
        <line x1="0" y1="0" x2="465" y2="12" />
        <line x1="0" y1="0" x2="442" y2="122" />
        <line x1="0" y1="0" x2="395" y2="238" />
        <line x1="0" y1="0" x2="318" y2="338" />
        <line x1="0" y1="0" x2="218" y2="416" />
        <line x1="0" y1="0" x2="98" y2="465" />
        <line x1="0" y1="0" x2="8" y2="485" />
      </g>
      <g stroke="#C8102E" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
        {!isBottomRight && (
          <path d="M 65 2 Q 55 18 62 17 Q 48 31 55 33 Q 38 45 44 47 Q 25 56 30 58 Q 10 64 14 65 Q 2 67 2 68" />
        )}
        <path d="M 130 3 Q 112 34 124 34 Q 98 62 111 67 Q 76 89 89 95 Q 52 110 61 117 Q 22 125 28 131 Q 4 134 3 136" />
        {!isBottomRight && (
          <path d="M 198 5 Q 170 50 188 52 Q 148 92 168 101 Q 116 132 135 143 Q 78 164 92 176 Q 34 186 42 197 Q 8 201 4 205" />
        )}
        <path d="M 265 7 Q 228 66 252 69 Q 198 122 225 135 Q 156 176 181 192 Q 104 218 124 236 Q 46 248 56 264 Q 12 268 5 275" />
        {!isBottomRight && (
          <path d="M 332 9 Q 285 82 316 87 Q 248 152 282 170 Q 196 220 227 241 Q 130 272 155 296 Q 58 310 70 331 Q 16 336 6 345" />
        )}
        <path d="M 398 10 Q 342 98 379 104 Q 298 182 338 204 Q 236 264 273 289 Q 156 326 186 356 Q 70 372 84 398 Q 20 404 7 415" />
        <path d="M 465 12 Q 400 115 442 122 Q 348 212 395 238 Q 275 308 318 338 Q 182 380 218 416 Q 82 434 98 465 Q 24 472 8 485" />
      </g>
    </svg>
  );
}

export default function AuthEntryGate() {
  const { loginWithGoogleCredential, loginWithStudentCredentials, skipPreviewAuth } = useAuth();
  const [authMode, setAuthMode] = useState<AuthMode>('signup');
  const [authName, setAuthName] = useState<string>('');
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [googleBtnWidth, setGoogleBtnWidth] = useState<string>(() => {
    if (typeof window === 'undefined') return '340';
    return String(Math.min(340, Math.max(220, window.innerWidth - 104)));
  });

  useEffect(() => {
    const updateWidth = () => {
      setGoogleBtnWidth(String(Math.min(340, Math.max(220, window.innerWidth - 104))));
    };
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const isPlaceholderClientId =
    !googleClientId || googleClientId.startsWith('your-google-client-id');

  const handleGoogleSuccess = (response: CredentialResponse) => {
    setAuthError('');
    if (!response.credential) {
      setAuthError('Google did not return a credential token. Please try again.');
      return;
    }

    try {
      loginWithGoogleCredential(response.credential);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to verify Google identity token.'
      );
    }
  };

  const handleGoogleError = () => {
    setAuthError(
      'Google Sign-In could not be completed. Check your Google Client ID or use Student Credentials below.'
    );
  };

  const handleManualPortalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');

    if (authMode === 'signup' && authName.trim().length < 2) {
      setAuthError('Please enter your full name (at least 2 characters) to create your portal account.');
      return;
    }
    if (!authEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim())) {
      setAuthError('Please enter a valid student email address.');
      return;
    }

    loginWithStudentCredentials({
      fullName: authMode === 'signup' ? authName.trim() : '',
      email: authEmail.trim()
    });
  };

  return (
    <section className="auth-gate-root" aria-label="WebSling 2026 Authentication Gate">
      <ScallopedCornerWeb variant="top-left" />
      <ScallopedCornerWeb variant="bottom-right" />
      <div className="auth-gate-horizon-bar" aria-hidden="true" />

      <motion.div
        className="auth-gate-card"
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header with Hexagonal Spider Emblem */}
        <div className="auth-gate-head-row">
          <SpiderLogo size={58} variant="hero" />
          <div>
            <p className="auth-gate-micro">WEBSLING 2026 PORTAL</p>
            <h1 className="auth-gate-title">
              {authMode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
            </h1>
          </div>
        </div>

        <p className="auth-gate-subtitle">
          Sign in with your student account to enter the 3D WebSling arena and register your squad.
        </p>

        {/* Pill Toggle Switch (Sign Up / Log In) */}
        <div className="auth-gate-pill-bar" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={authMode === 'signup'}
            className={`auth-gate-pill-btn ${authMode === 'signup' ? 'is-active' : ''}`}
            onClick={() => {
              setAuthMode('signup');
              setAuthError('');
            }}
          >
            Sign Up
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={authMode === 'login'}
            className={`auth-gate-pill-btn ${authMode === 'login' ? 'is-active' : ''}`}
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
            }}
          >
            Log In
          </button>
        </div>

        {/* Primary Google OAuth Button */}
        <div className="auth-gate-google-box">
          <div className="auth-gate-google-btn-host">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              theme="outline"
              shape="rectangular"
              size="large"
              text={authMode === 'signup' ? 'signup_with' : 'continue_with'}
              width={googleBtnWidth}
            />
          </div>
          {isPlaceholderClientId && (
            <p className="auth-gate-env-hint">
              Configure <code>VITE_GOOGLE_CLIENT_ID</code> in <code>.env</code> for live Google OAuth, or sign in below.
            </p>
          )}
        </div>

        <div className="auth-gate-divider">
          <span className="auth-gate-divider-line" />
          <span className="auth-gate-divider-text">OR STUDENT CREDENTIALS</span>
          <span className="auth-gate-divider-line" />
        </div>

        {/* Student Form Fields */}
        <form onSubmit={handleManualPortalSubmit} className="auth-gate-form" noValidate>
          {authMode === 'signup' && (
            <div className="auth-gate-field">
              <label className="auth-gate-label" htmlFor="gate-fullname">
                FULL NAME *
              </label>
              <input
                id="gate-fullname"
                type="text"
                autoComplete="name"
                className="auth-gate-input"
                placeholder="Peter Parker"
                value={authName}
                onChange={(e) => {
                  setAuthName(e.target.value);
                  if (authError) setAuthError('');
                }}
              />
            </div>
          )}

          <div className="auth-gate-field">
            <label className="auth-gate-label" htmlFor="gate-email">
              EMAIL ADDRESS *
            </label>
            <input
              id="gate-email"
              type="email"
              autoComplete="email"
              className="auth-gate-input"
              placeholder="you@college.edu"
              value={authEmail}
              onChange={(e) => {
                setAuthEmail(e.target.value);
                if (authError) setAuthError('');
              }}
            />
          </div>

          {authError && (
            <div className="auth-gate-error" role="alert">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          <button type="submit" className="auth-gate-submit-btn">
            {authMode === 'signup'
              ? 'SIGN UP & LAUNCH 3D PORTAL →'
              : 'LOG IN & LAUNCH 3D PORTAL →'}
          </button>
        </form>

        <div className="auth-gate-footer">
          <span className="auth-gate-footer-note">
            I Year • Zero Shot | II Year • Spec Telepathy | III Year • Auto Ops
          </span>
          <button
            type="button"
            className="auth-gate-skip-btn"
            onClick={() => skipPreviewAuth()}
          >
            <Terminal size={12} />
            <span>Skip Preview (Dev)</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
