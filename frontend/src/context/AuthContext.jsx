import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { warmUpBackend } from '../services/api';
import { usePortal } from '../hooks/usePortal';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { refreshCounsellors } = usePortal();

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => sessionStorage.getItem('auth_token'));
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(() =>
    Boolean(sessionStorage.getItem('auth_token'))
  );

  // Clean up any legacy localStorage user keys and re-hydrate active JWT session from MongoDB
  useEffect(() => {
    localStorage.removeItem('campuswell_auth_user_v1');
    localStorage.removeItem('campuswell_auth_token_v1');

    const activeToken = sessionStorage.getItem('auth_token');
    if (!activeToken) {
      setIsInitializing(false);
      warmUpBackend();
      return;
    }

    let cancelled = false;
    authService
      .getCurrentUser()
      .then((res) => {
        if (!cancelled && res?.data?.user) {
          setUser(res.data.user);
        }
      })
      .catch(() => {
        if (!cancelled) {
          sessionStorage.removeItem('auth_token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setIsInitializing(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /**
   * Authenticate against Express + MongoDB ('admins', 'counsellors', or 'students' collection)
   */
  const loginUser = async ({ email, password }) => {
    setIsLoading(true);
    try {
      const response = await authService.login({ email, password });
      const { token: jwtToken, user: dbUser } = response.data;

      sessionStorage.setItem('auth_token', jwtToken);
      setToken(jwtToken);
      setUser(dbUser);
      return { success: true, user: dbUser, message: response.message };
    } catch (error) {
      return { success: false, error: error.message || 'Invalid credentials.' };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Register new Student or Counsellor directly into MongoDB
   */
  const registerUser = async ({ fullName, email, password, role }) => {
    setIsLoading(true);
    try {
      if (role !== 'student' && role !== 'counsellor') {
        return {
          success: false,
          error: 'Public registration is restricted to Students and Counsellors.',
        };
      }

      const response = await authService.register({
        fullName,
        email,
        password,
        role,
      });

      const { token: jwtToken, user: dbUser } = response.data;
      sessionStorage.setItem('auth_token', jwtToken);
      setToken(jwtToken);
      setUser(dbUser);

      if (dbUser?.role === 'counsellor') {
        refreshCounsellors();
      }

      return { success: true, user: dbUser, message: response.message };
    } catch (error) {
      return { success: false, error: error.message || 'Registration failed.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = () => {
    authService.logout();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isInitializing,
        loginUser,
        registerUser,
        logoutUser,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
