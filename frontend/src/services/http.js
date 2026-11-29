// Cliente HTTP compartido: instancia de Axios con cookies, mensajes de error legibles
// y aviso global cuando la sesión vence (401).
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  timeout: 25000,
});

api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) window.dispatchEvent(new Event('session-expired'));
    error.message =
      error.response?.data?.message ||
      'No hay conexión con el servidor. Comprobá que el backend esté activo.';
    return Promise.reject(error);
  },
);

export const get = async (path, config) => (await api.get(path, config)).data;
