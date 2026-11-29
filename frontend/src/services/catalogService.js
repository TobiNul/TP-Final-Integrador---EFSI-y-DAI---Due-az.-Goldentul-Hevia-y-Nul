// Endpoints públicos del catálogo de videojuegos: listado/búsqueda y detalle.
import { get } from './http';

export const catalogService = {
  list: (params, signal) => get('/games', { params, signal }),
  detail: (id, signal) => get('/games/' + encodeURIComponent(id), { signal }),
};
