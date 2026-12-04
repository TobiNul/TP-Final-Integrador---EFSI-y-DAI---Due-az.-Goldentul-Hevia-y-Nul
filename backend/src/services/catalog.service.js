// Elige la API del catálogo: CATALOGO=omdb usa OMDb; vacío usa IGDB con credenciales de Twitch.
import { igdbGames, igdbGame } from './igdb.service.js';
import { omdbGames, omdbGame } from './omdb.service.js';

const useOmdb = () => process.env.CATALOGO === 'omdb';

export const provider = () => (useOmdb() ? 'omdb' : 'igdb');

export function games(query) {
  return useOmdb() ? omdbGames(query) : igdbGames(query);
}

export function game(idValue) {
  return useOmdb() ? omdbGame(idValue) : igdbGame(idValue);
}
