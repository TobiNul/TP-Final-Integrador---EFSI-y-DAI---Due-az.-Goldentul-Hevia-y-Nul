import 'dotenv/config';
import pg from 'pg';
import { dbConfig } from './db-config.js';

export const pool = new pg.Pool(
  process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL, ssl: dbConfig.ssl }
    : dbConfig,
);

// Corre el callback dentro de una transacción: si algo falla, se deshace todo.
export async function transaction(callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
