import { apiClient } from './api.js';

/**
 * Authentication Service
 * All registration and login operations persist & verify against MongoDB via Express API.
 */
export const authService = {
  /**
   * Log in user against MongoDB ('students' or 'counsellors' collection)
   */
  login: async (credentials) => {
    return apiClient('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  /**
   * Register a new student or counsellor into MongoDB
   */
  register: async (userData) => {
    return apiClient('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  /**
   * Fetch current authenticated user from MongoDB using active JWT
   */
  getCurrentUser: async () => {
    return apiClient('/auth/me', {
      method: 'GET',
    });
  },

  /**
   * Fetch counsellors stored in MongoDB for directory & search
   */
  getCounsellors: async () => {
    return apiClient('/auth/counsellors', {
      method: 'GET',
    });
  },

  /**
   * Fetch students stored in MongoDB (Admin JWT required)
   */
  getStudents: async () => {
    return apiClient('/auth/students', {
      method: 'GET',
    });
  },

  /**
   * Clear active session token
   */
  logout: () => {
    sessionStorage.removeItem('auth_token');
  },
};
