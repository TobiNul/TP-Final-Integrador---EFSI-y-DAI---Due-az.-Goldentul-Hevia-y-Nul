// Endpoints de cuenta: sesión actual, ingreso, registro, salida y edición del perfil.
import { api, get } from './http';

export const authService = {
  me: () => get('/auth/me'),
  login: async (data) => (await api.post('/auth/login', data)).data,
  register: async (data) => (await api.post('/auth/register', data)).data,
  logout: () => api.post('/auth/logout'),
  update: async (data) => (await api.patch('/auth/me', data)).data,
};
