import { apiClient } from './api.js';

/**
 * Authentication Service
 * Modular service layer for login, registration, and session management.
 * Ready for future backend connectivity.
 */
export const authService = {
  /**
   * Log in user with credentials
   * @param {Object} credentials - { email, password, rememberMe }
   */
  login: async (credentials) => {
    return apiClient('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  /**
   * Register a new user
   * @param {Object} userData - { fullName, email, password, role }
   */
  register: async (userData) => {
    return apiClient('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  /**
   * Fetch current authenticated user profile
   */
  getCurrentUser: async () => {
    return apiClient('/auth/me', {
      method: 'GET',
    });
  },

  /**
   * Clear local session tokens
   */
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  },
};
