import { transaction } from '../config/db.js';
import { fail } from '../utils/http-error.js';
import { id, text } from '../utils/validation.js';
import * as catalogService from './catalog.service.js';
import * as libraryRepository from '../repositories/library.repository.js';
import * as videojuegoRepository from '../repositories/videojuego.repository.js';
import * as collectionsRepository from '../repositories/collections.repository.js';
import * as activityRepository from '../repositories/activity.repository.js';

const estados = ['Quiero jugar', 'Jugando', 'Terminado', 'Abandonado'];

export function list(idUsuario) {
  return libraryRepository.findAll(idUsuario);
}

// Guarda un juego del catálogo externo en la base, dentro de una transacción ya abierta
export function saveGame(db, g) {
  return videojuegoRepository.upsert(db, g, catalogService.provider());
}

export async function add(idUsuario, externalId) {
  const g = await catalogService.game(id(externalId));
  return transaction(async (db) => {
    const gameId = await saveGame(db, g);
    if (await libraryRepository.add(db, idUsuario, gameId))
      await activityRepository.create(db, idUsuario, 'juego_agregado', gameId, null, {
        titulo: g.titulo,
      });
    return gameId;
  });
}

export async function update(idUsuario, gameIdValue, body) {
  const gameId = id(gameIdValue);
  const { estado, esFavorito, puntuacion, resena, horas } = body;
  if (!estados.includes(estado)) fail(400, 'Estado inválido.');
  if (typeof esFavorito !== 'boolean') fail(400, 'Favorito inválido.');
  if (puntuacion !== null && (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 10))
    fail(400, 'La puntuación va de 1 a 10.');
  if (typeof horas !== 'number' || !Number.isFinite(horas) || horas < 0 || horas > 999999)
    fail(400, 'Las horas deben estar entre 0 y 999999.');
  const review = text(resena, 5000);
  await transaction(async (db) => {
    const updated = await libraryRepository.update(db, idUsuario, gameId, {
      estado,
      esFavorito,
      puntuacion,
      resena: review,
      horas,
    });
    if (!updated) fail(404, 'Ese juego no está en tu biblioteca.');
    await activityRepository.create(db, idUsuario, 'juego_actualizado', gameId, null, {
      titulo: await videojuegoRepository.findTitle(db, gameId),
      estado,
      puntuacion,
      favorito: esFavorito,
      resena: !!review,
    });
  });
}

export async function remove(idUsuario, gameIdValue) {
  const gameId = id(gameIdValue);
  await transaction(async (db) => {
    if (!(await libraryRepository.remove(db, idUsuario, gameId)))
      fail(404, 'Ese juego no está en tu biblioteca.');
    await collectionsRepository.removeGameFromAll(db, idUsuario, gameId);
    await activityRepository.create(db, idUsuario, 'juego_quitado', gameId);
  });
}
