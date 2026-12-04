import { transaction } from '../config/db.js';
import { fail } from '../utils/http-error.js';
import { id, text } from '../utils/validation.js';
import * as collectionsRepository from '../repositories/collections.repository.js';
import * as libraryRepository from '../repositories/library.repository.js';
import * as activityRepository from '../repositories/activity.repository.js';

function readForm(body) {
  return {
    nombre: text(body.nombre, 100, true),
    descripcion: text(body.descripcion || '', 1000),
  };
}

export function list(idUsuario) {
  return collectionsRepository.findAll(idUsuario);
}

export async function create(idUsuario, body) {
  const { nombre, descripcion } = readForm(body);
  return transaction(async (db) => {
    const collection = await collectionsRepository.create(db, idUsuario, nombre, descripcion);
    await activityRepository.create(
      db,
      idUsuario,
      'coleccion_creada',
      null,
      collection.idColeccion,
      {
        nombre,
      },
    );
    return collection;
  });
}

export async function update(idUsuario, idValue, body) {
  const { nombre, descripcion } = readForm(body);
  const collectionId = id(idValue);
  await transaction(async (db) => {
    if (!(await collectionsRepository.update(db, idUsuario, collectionId, nombre, descripcion)))
      fail(404, 'Colección no encontrada.');
    await activityRepository.create(db, idUsuario, 'coleccion_editada', null, collectionId, {
      nombre,
    });
  });
}

export async function remove(idUsuario, idValue) {
  const collectionId = id(idValue);
  await transaction(async (db) => {
    const nombre = await collectionsRepository.remove(db, idUsuario, collectionId);
    if (nombre === null) fail(404, 'Colección no encontrada.');
    await activityRepository.create(db, idUsuario, 'coleccion_borrada', null, null, { nombre });
  });
}

export async function addGame(idUsuario, idValue, gameIdValue) {
  const collectionId = id(idValue);
  const gameId = id(gameIdValue);
  await transaction(async (db) => {
    const nombre = await collectionsRepository.findNameForUpdate(db, idUsuario, collectionId);
    if (nombre === null) fail(404, 'Colección no encontrada.');
    if (!(await libraryRepository.exists(db, idUsuario, gameId)))
      fail(400, 'Primero agregá el juego a tu biblioteca.');
    if (await collectionsRepository.addGame(db, collectionId, gameId))
      await activityRepository.create(
        db,
        idUsuario,
        'juego_agregado_coleccion',
        gameId,
        collectionId,
        {
          nombre,
        },
      );
  });
}

export async function removeGame(idUsuario, idValue, gameIdValue) {
  const collectionId = id(idValue);
  const gameId = id(gameIdValue);
  await transaction(async (db) => {
    if (!(await collectionsRepository.removeGame(db, idUsuario, collectionId, gameId)))
      fail(404, 'El juego no pertenece a esta colección.');
    await activityRepository.create(db, idUsuario, 'juego_quitado_coleccion', gameId, collectionId);
  });
}
