import api from './api';

/**
 * authService
 * -----------
 * Thin wrapper around the /auth endpoints. AuthContext is the only place
 * that should call these directly — components use useAuth() instead.
 */
export const authService = {
  register: (payload) => api.post('/auth/register', payload).then((res) => res.data.data),
  login: (payload) => api.post('/auth/login', payload).then((res) => res.data.data),
  logout: () => api.post('/auth/logout').then((res) => res.data),
  refresh: () => api.post('/auth/refresh').then((res) => res.data.data),
  me: () => api.get('/auth/me').then((res) => res.data.data.user),
};

export default authService;
