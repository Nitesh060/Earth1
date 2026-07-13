import { createContext, useEffect, useMemo, useState } from 'react';
import { getStoredToken, setStoredToken, clearStoredToken } from '@/utils/tokenStorage';
import authService from '@/services/authService';

export const AuthContext = createContext(null);

/**
 * AuthProvider
 * ------------
 * Owns session state. On mount it attempts a silent refresh (using the
 * httpOnly refresh cookie) so a page reload doesn't force a re-login as
 * long as the refresh token is still valid — the access token itself is
 * kept in memory + localStorage only as a convenience, never trusted as
 * the source of truth.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getStoredToken);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const { user: refreshedUser, accessToken } = await authService.refresh();
        if (cancelled) return;
        setStoredToken(accessToken);
        setTokenState(accessToken);
        setUser(refreshedUser);
      } catch {
        if (cancelled) return;
        clearStoredToken();
        setTokenState(null);
        setUser(null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (credentials) => {
    const { user: loggedInUser, accessToken } = await authService.login(credentials);
    setStoredToken(accessToken);
    setTokenState(accessToken);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (payload) => {
    const { user: newUser, accessToken } = await authService.register(payload);
    setStoredToken(accessToken);
    setTokenState(accessToken);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      clearStoredToken();
      setTokenState(null);
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({
      user,
      token,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
      setUser,
    }),
    [user, token, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
