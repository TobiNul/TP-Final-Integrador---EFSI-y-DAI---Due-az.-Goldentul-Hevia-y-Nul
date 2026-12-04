import { pool } from '../config/db.js';
import { gameFields } from './videojuego.repository.js';

export async function findAll(idUsuario) {
  const { rows } = await pool.query(
    'SELECT ' +
      gameFields +
      ',b.* FROM biblioteca b JOIN videojuegos v USING ("idVideojuego") WHERE b."idUsuario"=$1 ORDER BY b."fechaAgregado" DESC',
    [idUsuario],
  );
  return rows;
}

// Devuelve true si se agregó (false si ya estaba)
export async function add(db, idUsuario, idVideojuego) {
  const { rowCount } = await db.query(
    'INSERT INTO biblioteca ("idUsuario","idVideojuego") VALUES ($1,$2) ON CONFLICT DO NOTHING',
    [idUsuario, idVideojuego],
  );
  return rowCount > 0;
}

export async function update(
  db,
  idUsuario,
  idVideojuego,
  { estado, esFavorito, puntuacion, resena, horas },
) {
  const { rows } = await db.query(
    'UPDATE biblioteca SET estado=$3,"esFavorito"=$4,puntuacion=$5,resena=$6,horas=$7 WHERE "idUsuario"=$1 AND "idVideojuego"=$2 RETURNING *',
    [idUsuario, idVideojuego, estado, esFavorito, puntuacion, resena, horas],
  );
  return rows[0] || null;
}

export async function remove(db, idUsuario, idVideojuego) {
  const { rowCount } = await db.query(
    'DELETE FROM biblioteca WHERE "idUsuario"=$1 AND "idVideojuego"=$2 RETURNING *',
    [idUsuario, idVideojuego],
  );
  return rowCount > 0;
}

export async function exists(db, idUsuario, idVideojuego) {
  const { rowCount } = await db.query(
    'SELECT 1 FROM biblioteca WHERE "idUsuario"=$1 AND "idVideojuego"=$2',
    [idUsuario, idVideojuego],
  );
  return rowCount > 0;
}
