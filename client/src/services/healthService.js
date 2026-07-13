import api from './api';

/**
 * healthService
 * -------------
 * The only endpoint Module 0 actually calls end-to-end: GET /health.
 * Used by the foundation landing page to prove client <-> server wiring.
 */
export const healthService = {
  check: () => api.get('/health').then((res) => res.data),
};

export default healthService;
