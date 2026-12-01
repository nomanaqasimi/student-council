import React, { createContext, useState, useEffect } from 'react';
import { ADMIN_ACCOUNT } from '../data/mockData';
import { usePortal } from '../hooks/usePortal';

export const AuthContext = createContext(null);

const AUTH_USER_KEY = 'campuswell_auth_user_v1';
const AUTH_TOKEN_KEY = 'campuswell_auth_token_v1';

export const AuthProvider = ({ children }) => {
  const { students, counsellors, registerMemberProfile } = usePortal();

  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_TOKEN_KEY));
  const [isLoading, setIsLoading] = useState(false);

  // Keep signed-in user synchronized if profile is updated in PortalContext
  useEffect(() => {
    if (!user) return;
    if (user.role === 'student') {
      const updated = students.find((s) => s.id === user.id || s.email === user.email);
      if (updated && JSON.stringify(updated) !== JSON.stringify(user)) {
        setUser(updated);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      }
    } else if (user.role === 'counsellor') {
      const updated = counsellors.find((c) => c.id === user.id || c.email === user.email);
      if (updated && JSON.stringify(updated) !== JSON.stringify(user)) {
        setUser(updated);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      }
    }
  }, [students, counsellors, user]);

  const persistSession = (account) => {
    const fakeJwt = `cw-session-${account.role}-${Date.now()}`;
    setUser(account);
    setToken(fakeJwt);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(account));
    localStorage.setItem(AUTH_TOKEN_KEY, fakeJwt);
  };

  /**
   * Role-based Login
   * Matches email against Students, Counsellors, or Admin accounts.
   * For unknown emails during frontend demo, logs in as a Student session seamlessly.
   */
  const loginUser = async ({ email }) => {
    setIsLoading(true);
    try {
      const normalized = email.trim().toLowerCase();

      if (normalized === ADMIN_ACCOUNT.email.toLowerCase()) {
        persistSession(ADMIN_ACCOUNT);
        return { success: true, user: ADMIN_ACCOUNT };
      }

      const matchedCounsellor = counsellors.find(
        (c) => c.email.toLowerCase() === normalized
      );
      if (matchedCounsellor) {
        if (!matchedCounsellor.isActive) {
          return { success: false, error: 'This counsellor account is currently inactive.' };
        }
        persistSession(matchedCounsellor);
        return { success: true, user: matchedCounsellor };
      }

      const matchedStudent = students.find(
        (s) => s.email.toLowerCase() === normalized
      );
      if (matchedStudent) {
        if (!matchedStudent.isActive) {
          return { success: false, error: 'This student account is currently suspended.' };
        }
        persistSession(matchedStudent);
        return { success: true, user: matchedStudent };
      }

      // If not found in seeded list, create a local student session for easy testing
      const guestStudent = registerMemberProfile({
        fullName: normalized.split('@')[0].replace(/[._]/g, ' '),
        email: normalized,
        role: 'student',
      });
      persistSession(guestStudent);
      return { success: true, user: guestStudent };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Instant Demo Sign-in for Student, Counsellor, or Admin
   */
  const demoLogin = (role) => {
    if (role === 'admin') {
      persistSession(ADMIN_ACCOUNT);
      return ADMIN_ACCOUNT;
    }
    if (role === 'counsellor') {
      const target = counsellors[0];
      persistSession(target);
      return target;
    }
    const target = students[0];
    persistSession(target);
    return target;
  };

  /**
   * Role-based Registration (Student or Counsellor only)
   */
  const registerUser = async ({ fullName, email, role }) => {
    setIsLoading(true);
    try {
      if (role !== 'student' && role !== 'counsellor') {
        return { success: false, error: 'Public registration is restricted to Students and Counsellors.' };
      }
      const createdAccount = registerMemberProfile({ fullName, email, role });
      persistSession(createdAccount);
      return { success: true, user: createdAccount };
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        loginUser,
        demoLogin,
        registerUser,
        logoutUser,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
