import { apiClient } from './api.js';

/**
 * Authentication & Public Directory Service
 * Maps strictly to verified /api/v1/auth endpoints on the Express backend.
 */
export const authService = {
  login: async (credentials) => {
    return apiClient('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  register: async (userData) => {
    return apiClient('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  getCurrentUser: async () => {
    return apiClient('/auth/me', {
      method: 'GET',
    });
  },

  getCounsellors: async () => {
    return apiClient('/auth/counsellors', {
      method: 'GET',
    });
  },

  logout: () => {
    sessionStorage.removeItem('auth_token');
  },
};
