import { apiClient } from './api.js';

/**
 * Admin Service
 * Calls protected /api/v1/admin endpoints for managing Students & Counsellors in MongoDB.
 */
export const adminService = {
  getStudents: async () => {
    return apiClient('/admin/students', { method: 'GET' });
  },

  toggleStudentStatus: async (id) => {
    return apiClient(`/admin/students/${id}/status`, { method: 'PATCH' });
  },

  deleteStudent: async (id) => {
    return apiClient(`/admin/students/${id}`, { method: 'DELETE' });
  },

  getCounsellors: async () => {
    return apiClient('/admin/counsellors', { method: 'GET' });
  },

  toggleCounsellorStatus: async (id) => {
    return apiClient(`/admin/counsellors/${id}/status`, { method: 'PATCH' });
  },

  deleteCounsellor: async (id) => {
    return apiClient(`/admin/counsellors/${id}`, { method: 'DELETE' });
  },
};
