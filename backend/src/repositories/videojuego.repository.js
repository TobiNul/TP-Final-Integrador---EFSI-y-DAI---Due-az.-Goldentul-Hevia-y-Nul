import { pool } from '../config/db.js';

export const gameFields =
  'v."idVideojuego" AS id,v."idExterno",v.titulo,v.descripcion,v."portadaUrl",v.imagen,v.generos,v.plataformas,v."fechaLanzamiento",v."puntuacionApi",v.desarrolladora';

// Guarda (o actualiza) en la base un juego que vino de la API externa y devuelve su id interno
export async function upsert(db, g, proveedor) {
  const { rows } = await db.query(
    'INSERT INTO videojuegos ("proveedorApi","idExterno",titulo,descripcion,"portadaUrl",imagen,generos,plataformas,"fechaLanzamiento","puntuacionApi",desarrolladora) VALUES ($11,$1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT ("proveedorApi","idExterno") DO UPDATE SET titulo=EXCLUDED.titulo, descripcion=EXCLUDED.descripcion,"portadaUrl"=EXCLUDED."portadaUrl",imagen=EXCLUDED.imagen,generos=EXCLUDED.generos,plataformas=EXCLUDED.plataformas RETURNING "idVideojuego"',
    [
      String(g.id),
      g.titulo,
      g.descripcion,
      g.portadaUrl,
      g.imagen,
      g.generos,
      g.plataformas,
      g.fechaLanzamiento,
      g.puntuacionApi,
      g.desarrolladora,
      proveedor,
    ],
  );
  return rows[0].idVideojuego;
}

export async function findTitle(db, idVideojuego) {
  const { rows } = await db.query('SELECT titulo FROM videojuegos WHERE "idVideojuego"=$1', [
    idVideojuego,
  ]);
  return rows[0]?.titulo;
}

// Juegos de OMDb ya guardados, para listar el catálogo cuando no hay búsqueda
export async function findSavedOmdb({ sort, offset }) {
  const { rows } = await pool.query(
    'SELECT v."idExterno" AS id,v.titulo,v.descripcion,v."portadaUrl",v.imagen,v.generos,v.plataformas,' +
      'to_char(v."fechaLanzamiento",\'YYYY-MM-DD\') AS "fechaLanzamiento",v."puntuacionApi"::float AS "puntuacionApi",v.desarrolladora ' +
      'FROM videojuegos v LEFT JOIN biblioteca b USING ("idVideojuego") WHERE v."proveedorApi"=\'omdb\' ' +
      'GROUP BY v."idVideojuego" ORDER BY ' +
      (sort === 'newest'
        ? 'v."fechaLanzamiento" DESC NULLS LAST'
        : 'count(b."idUsuario") DESC, v.titulo') +
      ' LIMIT 24 OFFSET $1',
    [offset],
  );
  return rows;
}
