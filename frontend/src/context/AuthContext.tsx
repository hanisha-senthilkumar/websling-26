import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { api } from '../services/api';

export interface GoogleJwtPayload {
  sub: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  email: string;
  picture?: string;
  exp?: number;
}

export interface AuthUser {
  sub: string;
  name: string;
  firstName: string;
  email: string;
  picture: string;
  credential: string;
  isDevPreview?: boolean;
  // Compatibility aliases used across registration views
  fullName: string;
  phone?: string;
  college?: string;
  department?: string;
  yearOfStudy?: string;
}

interface LegacyLoginPayload {
  email: string;
  password: string;
}

interface LegacySignupPayload {
  fullName: string;
  email: string;
  phone?: string;
  college?: string;
  password: string;
}

export interface StudentCredentialPayload {
  fullName: string;
  email: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  showTransition: boolean;
  selectedEventSlug: string;
  setSelectedEventSlug: (slug: string) => void;
  loginWithGoogleCredential: (credential: string) => AuthUser;
  loginWithStudentCredentials: (payload: StudentCredentialPayload) => AuthUser;
  skipPreviewAuth: () => AuthUser;
  completeTransition: () => void;
  replayTransition: () => void;
  logout: () => void;
  login: (credentials: LegacyLoginPayload) => Promise<AuthUser>;
  signup: (payload: LegacySignupPayload) => Promise<AuthUser>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const GOOGLE_USER_KEY = 'ws26_google_user';
const SELECTED_EVENT_KEY = 'ws26_selected_event';
const LEGACY_TOKEN_KEY = 'ws26_token';
const STUDENT_PROFILES_KEY = 'ws26_student_profiles';

function extractFirstName(fullName: string, email: string): string {
  const trimmed = fullName.trim();
  if (trimmed.length > 0) {
    return trimmed.split(/\s+/)[0];
  }
  const emailPrefix = email.split('@')[0];
  return emailPrefix || 'Student';
}

function readRememberedName(email: string): string {
  try {
    const raw = localStorage.getItem(STUDENT_PROFILES_KEY);
    if (!raw) return '';
    const map = JSON.parse(raw) as Record<string, string>;
    return map[email.trim().toLowerCase()] || '';
  } catch {
    return '';
  }
}

function rememberStudentProfile(email: string, fullName: string): void {
  try {
    const key = email.trim().toLowerCase();
    const cleanName = fullName.trim();
    if (!key || !cleanName) return;
    const raw = localStorage.getItem(STUDENT_PROFILES_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[key] = cleanName;
    localStorage.setItem(STUDENT_PROFILES_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function syncBackendPortalSession(user: AuthUser): void {
  api
    .portalAuth({
      fullName: user.fullName,
      email: user.email,
      department: user.department || '',
      yearOfStudy: user.yearOfStudy || '',
      college: user.college || ''
    })
    .then((res) => {
      if (res?.token) {
        localStorage.setItem(LEGACY_TOKEN_KEY, res.token);
      }
    })
    .catch(() => {
      // Non-blocking: frontend session remains valid even without backend DB
    });
}

function isTokenExpired(credential?: string): boolean {
  if (!credential || !credential.includes('.')) return false;
  try {
    const decoded = jwtDecode<GoogleJwtPayload>(credential);
    if (typeof decoded.exp === 'number' && decoded.exp * 1000 < Date.now()) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function readStoredUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(GOOGLE_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.email !== 'string') {
      sessionStorage.removeItem(GOOGLE_USER_KEY);
      return null;
    }
    if (isTokenExpired(parsed.credential)) {
      sessionStorage.removeItem(GOOGLE_USER_KEY);
      return null;
    }
    const name = typeof parsed.name === 'string' && parsed.name ? parsed.name : parsed.email;
    return {
      sub: parsed.sub,
      name,
      firstName:
        typeof parsed.firstName === 'string' && parsed.firstName
          ? parsed.firstName
          : extractFirstName(name, parsed.email),
      email: parsed.email,
      picture: typeof parsed.picture === 'string' ? parsed.picture : '',
      credential: typeof parsed.credential === 'string' ? parsed.credential : '',
      isDevPreview: Boolean(parsed.isDevPreview),
      fullName: name,
      phone: parsed.phone,
      college: parsed.college,
      department: parsed.department,
      yearOfStudy: parsed.yearOfStudy
    };
  } catch {
    sessionStorage.removeItem(GOOGLE_USER_KEY);
    return null;
  }
}

function persistSessionUser(nextUser: AuthUser): void {
  sessionStorage.setItem(
    GOOGLE_USER_KEY,
    JSON.stringify({
      sub: nextUser.sub,
      name: nextUser.name,
      firstName: nextUser.firstName,
      email: nextUser.email,
      picture: nextUser.picture,
      credential: nextUser.credential,
      isDevPreview: nextUser.isDevPreview ?? false
    })
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const [showTransition, setShowTransition] = useState<boolean>(false);
  const [selectedEventSlug, setSelectedEventSlugState] = useState<string>(
    () => sessionStorage.getItem(SELECTED_EVENT_KEY) || ''
  );

  const setSelectedEventSlug = useCallback((slug: string) => {
    const clean = slug || '';
    setSelectedEventSlugState(clean);
    if (clean) {
      sessionStorage.setItem(SELECTED_EVENT_KEY, clean);
    } else {
      sessionStorage.removeItem(SELECTED_EVENT_KEY);
    }
  }, []);

  const loginWithGoogleCredential = useCallback((credential: string): AuthUser => {
    const decoded = jwtDecode<GoogleJwtPayload>(credential);
    if (!decoded.sub || !decoded.email) {
      throw new Error('Google credential is missing required account details.');
    }

    const displayName =
      decoded.name?.trim() ||
      [decoded.given_name, decoded.family_name].filter(Boolean).join(' ').trim() ||
      decoded.email.split('@')[0];

    const nextUser: AuthUser = {
      sub: decoded.sub,
      name: displayName,
      firstName: decoded.given_name?.trim() || extractFirstName(displayName, decoded.email),
      email: decoded.email,
      picture: decoded.picture || '',
      credential,
      isDevPreview: false,
      fullName: displayName
    };

    rememberStudentProfile(decoded.email, displayName);
    persistSessionUser(nextUser);
    syncBackendPortalSession(nextUser);
    setUser(nextUser);
    setShowTransition(true);
    return nextUser;
  }, []);

  const loginWithStudentCredentials = useCallback(
    (payload: StudentCredentialPayload): AuthUser => {
      const cleanEmail = payload.email.trim();
      const explicitName = payload.fullName.trim();
      const rememberedName = explicitName ? '' : readRememberedName(cleanEmail);
      const displayName =
        explicitName || rememberedName || extractFirstName('', cleanEmail);

      if (explicitName) {
        rememberStudentProfile(cleanEmail, explicitName);
      }

      const nextUser: AuthUser = {
        sub: `student-${cleanEmail.toLowerCase()}`,
        name: displayName,
        firstName: extractFirstName(displayName, cleanEmail),
        email: cleanEmail,
        picture: '',
        credential: 'portal-session',
        isDevPreview: false,
        fullName: displayName
      };

      persistSessionUser(nextUser);
      syncBackendPortalSession(nextUser);
      setUser(nextUser);
      setShowTransition(true);
      return nextUser;
    },
    []
  );

  const skipPreviewAuth = useCallback((): AuthUser => {
    const previewUser: AuthUser = {
      sub: 'dev-preview-peter-parker',
      name: 'Peter Parker',
      firstName: 'Peter',
      email: 'peter.parker@websling.dev',
      picture: '',
      credential: 'dev-preview-session',
      isDevPreview: true,
      fullName: 'Peter Parker',
      college: 'CSE-B Symposium Lab',
      department: 'CSE',
      yearOfStudy: '3rd Year'
    };

    persistSessionUser(previewUser);
    syncBackendPortalSession(previewUser);
    setUser(previewUser);
    setShowTransition(true);
    return previewUser;
  }, []);

  const completeTransition = useCallback(() => {
    setShowTransition(false);
  }, []);

  const replayTransition = useCallback(() => {
    setShowTransition(true);
  }, []);

  const logout = useCallback(() => {
    try {
      googleLogout();
    } catch {
      // Ignore if GIS script is not initialized (e.g. dev preview mode)
    }
    sessionStorage.removeItem(GOOGLE_USER_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    setShowTransition(false);
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    const stored = readStoredUser();
    if (stored) {
      setUser(stored);
    }
  }, []);

  const login = useCallback(async (credentials: LegacyLoginPayload): Promise<AuthUser> => {
    const data = await api.login(credentials);
    localStorage.setItem(LEGACY_TOKEN_KEY, data.token);
    const displayName = data.user?.fullName || credentials.email;
    const mapped: AuthUser = {
      sub: String(data.user?.id ?? credentials.email),
      name: displayName,
      firstName: extractFirstName(displayName, credentials.email),
      email: data.user?.email || credentials.email,
      picture: '',
      credential: data.token || '',
      fullName: displayName,
      phone: data.user?.phone,
      college: data.user?.college,
      department: data.user?.department,
      yearOfStudy: data.user?.yearOfStudy
    };
    persistSessionUser(mapped);
    setUser(mapped);
    return mapped;
  }, []);

  const signup = useCallback(async (payload: LegacySignupPayload): Promise<AuthUser> => {
    const data = await api.signup(payload);
    localStorage.setItem(LEGACY_TOKEN_KEY, data.token);
    const displayName = data.user?.fullName || payload.fullName;
    const mapped: AuthUser = {
      sub: String(data.user?.id ?? payload.email),
      name: displayName,
      firstName: extractFirstName(displayName, payload.email),
      email: data.user?.email || payload.email,
      picture: '',
      credential: data.token || '',
      fullName: displayName,
      phone: data.user?.phone || payload.phone,
      college: data.user?.college || payload.college,
      department: data.user?.department,
      yearOfStudy: data.user?.yearOfStudy
    };
    persistSessionUser(mapped);
    setUser(mapped);
    return mapped;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading: false,
      isAuthenticated: Boolean(user),
      showTransition,
      selectedEventSlug,
      setSelectedEventSlug,
      loginWithGoogleCredential,
      loginWithStudentCredentials,
      skipPreviewAuth,
      completeTransition,
      replayTransition,
      logout,
      login,
      signup,
      refreshProfile
    }),
    [
      user,
      showTransition,
      selectedEventSlug,
      setSelectedEventSlug,
      loginWithGoogleCredential,
      loginWithStudentCredentials,
      skipPreviewAuth,
      completeTransition,
      replayTransition,
      logout,
      login,
      signup,
      refreshProfile
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
