import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getStoredToken } from '../services/api';

const AuthContext = createContext(null);

const SELECTED_EVENT_KEY = 'ws26_selected_event';
const TOKEN_KEY = 'ws26_token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEventSlug, setSelectedEventSlugState] = useState(
    () => sessionStorage.getItem(SELECTED_EVENT_KEY) || ''
  );

  const setSelectedEventSlug = useCallback((slug) => {
    const clean = slug || '';
    setSelectedEventSlugState(clean);
    if (clean) {
      sessionStorage.setItem(SELECTED_EVENT_KEY, clean);
    } else {
      sessionStorage.removeItem(SELECTED_EVENT_KEY);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { user: profile } = await api.getMe();
      setUser(profile);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = useCallback(async (credentials) => {
    const data = await api.login(credentials);
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const signup = useCallback(async (payload) => {
    const data = await api.signup(payload);
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        selectedEventSlug,
        setSelectedEventSlug,
        login,
        signup,
        logout,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
