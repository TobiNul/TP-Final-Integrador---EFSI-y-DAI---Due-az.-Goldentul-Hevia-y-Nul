import { pool } from '../config/db.js';

export async function findAll(idUsuario) {
  const { rows } = await pool.query(
    'SELECT c.*,COALESCE(array_agg(cv."idVideojuego") FILTER (WHERE cv."idVideojuego" IS NOT NULL),\'{}\') AS juegos FROM colecciones c LEFT JOIN "coleccionesVideojuegos" cv USING ("idColeccion") WHERE c."idUsuario"=$1 GROUP BY c."idColeccion" ORDER BY c."fechaCreacion" DESC',
    [idUsuario],
  );
  return rows;
}

export async function count(idUsuario) {
  const { rows } = await pool.query(
    'SELECT count(*)::int AS total FROM colecciones WHERE "idUsuario"=$1',
    [idUsuario],
  );
  return rows[0].total;
}

export async function create(db, idUsuario, nombre, descripcion) {
  const { rows } = await db.query(
    'INSERT INTO colecciones ("idUsuario",nombre,descripcion) VALUES ($1,$2,$3) RETURNING *',
    [idUsuario, nombre, descripcion],
  );
  return rows[0];
}

export async function update(db, idUsuario, idColeccion, nombre, descripcion) {
  const { rowCount } = await db.query(
    'UPDATE colecciones SET nombre=$3,descripcion=$4 WHERE "idUsuario"=$1 AND "idColeccion"=$2',
    [idUsuario, idColeccion, nombre, descripcion],
  );
  return rowCount > 0;
}

// Devuelve el nombre de la colección borrada, o null si no existía
export async function remove(db, idUsuario, idColeccion) {
  const { rows } = await db.query(
    'DELETE FROM colecciones WHERE "idUsuario"=$1 AND "idColeccion"=$2 RETURNING nombre',
    [idUsuario, idColeccion],
  );
  return rows[0]?.nombre ?? null;
}

// Bloquea la fila mientras dura la transacción
export async function findNameForUpdate(db, idUsuario, idColeccion) {
  const { rows } = await db.query(
    'SELECT nombre FROM colecciones WHERE "idUsuario"=$1 AND "idColeccion"=$2 FOR UPDATE',
    [idUsuario, idColeccion],
  );
  return rows[0]?.nombre ?? null;
}

export async function addGame(db, idColeccion, idVideojuego) {
  const { rowCount } = await db.query(
    'INSERT INTO "coleccionesVideojuegos" ("idColeccion","idVideojuego") VALUES ($1,$2) ON CONFLICT DO NOTHING',
    [idColeccion, idVideojuego],
  );
  return rowCount > 0;
}

export async function removeGame(db, idUsuario, idColeccion, idVideojuego) {
  const { rowCount } = await db.query(
    'DELETE FROM "coleccionesVideojuegos" WHERE "idColeccion"=$2 AND "idVideojuego"=$3 AND "idColeccion" IN (SELECT "idColeccion" FROM colecciones WHERE "idUsuario"=$1)',
    [idUsuario, idColeccion, idVideojuego],
  );
  return rowCount > 0;
}

// Saca un juego de todas las colecciones del usuario (cuando lo quita de la biblioteca)
export async function removeGameFromAll(db, idUsuario, idVideojuego) {
  await db.query(
    'DELETE FROM "coleccionesVideojuegos" WHERE "idVideojuego"=$2 AND "idColeccion" IN (SELECT "idColeccion" FROM colecciones WHERE "idUsuario"=$1)',
    [idUsuario, idVideojuego],
  );
}
