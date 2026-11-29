// Endpoints privados del usuario: biblioteca, colecciones, actividad y estadísticas.
import { api, get } from './http';

export const personalService = {
  library: () => get('/library'),
  collections: () => get('/collections'),
  activity: () => get('/activity'),
  stats: () => get('/stats'),
  add: (igdbId) => api.post('/library', { igdbId: Number(igdbId) }),
  update: (id, data) => api.patch('/library/' + id, data),
  remove: (id) => api.delete('/library/' + id),
  createCollection: (data) => api.post('/collections', data),
  editCollection: (id, data) => api.patch('/collections/' + id, data),
  deleteCollection: (id) => api.delete('/collections/' + id),
  addToCollection: (id, game) => api.put('/collections/' + id + '/games/' + game),
  removeFromCollection: (id, game) => api.delete('/collections/' + id + '/games/' + game),
};
