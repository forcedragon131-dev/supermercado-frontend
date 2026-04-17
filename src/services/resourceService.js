import api from './api';

const extractCollection = (response) => {
  const payload = response?.data;

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.results)) return payload.results;

  return [];
};

export const createResourceService = (endpoint) => ({
  async getAll() {
    const response = await api.get(endpoint);
    return extractCollection(response);
  },

  async create(payload) {
    return api.post(endpoint, payload);
  },

  async update(id, payload) {
    return api.put(`${endpoint}/${id}`, payload);
  },

  async remove(id) {
    return api.delete(`${endpoint}/${id}`);
  },
});
