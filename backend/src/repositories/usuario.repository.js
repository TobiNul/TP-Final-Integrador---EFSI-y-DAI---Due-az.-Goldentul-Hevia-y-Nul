import { pool } from '../config/db.js';

const fields = '"idUsuario",username,email,"nombreCompleto","fotoPerfil",biografia,preferencias';

export async function create(username, email, passwordHash) {
  const { rows } = await pool.query(
    'INSERT INTO usuarios (username,email,"passwordHash") VALUES ($1,$2,$3) RETURNING ' + fields,
    [username, email, passwordHash],
  );
  return rows[0];
}

// Incluye passwordHash: solo para el login
export async function findByEmailWithPassword(email) {
  const { rows } = await pool.query('SELECT * FROM usuarios WHERE lower(email)=$1', [email]);
  return rows[0] || null;
}

export async function findById(idUsuario) {
  const { rows } = await pool.query('SELECT ' + fields + ' FROM usuarios WHERE "idUsuario"=$1', [
    idUsuario,
  ]);
  return rows[0] || null;
}

export async function updateProfile(
  idUsuario,
  { nombreCompleto, biografia, fotoPerfil, preferencias },
) {
  const { rows } = await pool.query(
    'UPDATE usuarios SET "nombreCompleto"=$2,biografia=$3,"fotoPerfil"=$4,preferencias=$5 WHERE "idUsuario"=$1 RETURNING ' +
      fields,
    [idUsuario, nombreCompleto, biografia, fotoPerfil, preferencias],
  );
  return rows[0];
}
