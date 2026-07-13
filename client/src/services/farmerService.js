import api from './api';

/**
 * farmerService
 * -------------
 * Thin wrapper around /farmers and /farms. All of these require an
 * authenticated staff account (Admin/Branch Manager/Loan Officer/Field
 * Officer) — the server enforces this regardless of what the client sends.
 */
export const farmerService = {
  list: (params) => api.get('/farmers', { params }).then((res) => res.data),
  get: (id) => api.get(`/farmers/${id}`).then((res) => res.data.data.farmer),
  create: (payload) => api.post('/farmers', payload).then((res) => res.data.data.farmer),
  update: (id, payload) => api.patch(`/farmers/${id}`, payload).then((res) => res.data.data.farmer),
  remove: (id) => api.delete(`/farmers/${id}`).then((res) => res.data),

  listFarms: (farmerId) => api.get(`/farmers/${farmerId}/farms`).then((res) => res.data.data),
  addFarm: (farmerId, payload) =>
    api.post(`/farmers/${farmerId}/farms`, payload).then((res) => res.data.data.farm),
  updateFarm: (farmId, payload) => api.patch(`/farms/${farmId}`, payload).then((res) => res.data.data.farm),
  removeFarm: (farmId) => api.delete(`/farms/${farmId}`).then((res) => res.data),
};

export default farmerService;
