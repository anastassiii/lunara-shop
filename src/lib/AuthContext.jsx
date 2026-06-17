import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from 'react';
import { appParams } from '@/lib/app-params';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true);

  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [appPublicSettings, setAppPublicSettings] = useState(null);

  // ---------------- PUBLIC APP STATE ----------------
  const checkAppState = useCallback(async () => {
    try {
      setIsLoadingPublicSettings(true);
      setAuthError(null);

      const res = await fetch(`/api/apps/public/${appParams.appId}`);

      if (!res.ok) {
        const err = await res.json();

        setAuthError({
          type: err.reason || 'unknown',
          message: err.message || 'Failed to load app',
        });

        setIsLoadingPublicSettings(false);
        return;
      }

      const data = await res.json();
      setAppPublicSettings(data);
    } catch (error) {
      setAuthError({
        type: 'unknown',
        message: error.message,
      });
    } finally {
      setIsLoadingPublicSettings(false);
    }
  }, []);

  // ---------------- USER AUTH (ONLY MANUAL OR SILENT CHECK) ----------------
  const checkUserAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        setAuthChecked(true);
        return;
      }

      setIsLoadingAuth(true);

      const res = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Unauthorized');
      }

      const userData = await res.json();

      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Auth failed:', error);

      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoadingAuth(false);
      setAuthChecked(true);
    }
  }, []);

  // ---------------- INIT (ONLY PUBLIC APP) ----------------
  useEffect(() => {
    checkAppState();
  }, [checkAppState]);

  // ---------------- LOGOUT ----------------
  const logout = (shouldRedirect = true) => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');

    if (shouldRedirect) {
      window.location.href = '/login';
    }
  };

  // ---------------- LOGIN NAV ----------------
  const navigateToLogin = () => {
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoadingAuth,
        isLoadingPublicSettings,
        authError,
        appPublicSettings,
        authChecked,
        logout,
        navigateToLogin,
        checkUserAuth, // теперь вызывается ТОЛЬКО вручную (например login page)
        checkAppState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};