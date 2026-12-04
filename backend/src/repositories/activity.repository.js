import { pool } from '../config/db.js';

export async function create(
  db,
  idUsuario,
  tipo,
  idVideojuego = null,
  idColeccion = null,
  detalle = {},
) {
  await db.query(
    'INSERT INTO actividad ("idUsuario",tipo,"idVideojuego","idColeccion",detalle) VALUES ($1,$2,$3,$4,$5)',
    [idUsuario, tipo, idVideojuego, idColeccion, detalle],
  );
}

export async function findRecent(idUsuario, limit = 100) {
  const { rows } = await pool.query(
    'SELECT * FROM actividad WHERE "idUsuario"=$1 ORDER BY fecha DESC,"idActividad" DESC LIMIT $2',
    [idUsuario, limit],
  );
  return rows;
}
