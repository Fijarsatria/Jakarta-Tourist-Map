import mysql from 'mysql2/promise';

const {
  DB_HOST = '127.0.0.1',
  DB_PORT = '3306',
  DB_USER = 'root',
  DB_PASSWORD = '',
  DB_NAME = 'jtm_db',
  DB_POOL_SIZE = '10',
} = process.env;

const resolvedPort = DB_PORT ? Number(DB_PORT) : 3306;
const resolvedPoolSize = DB_POOL_SIZE ? Number(DB_POOL_SIZE) : 10;

// Koneksi ke MySQL Laragon / production (dibaca dari ENV)
const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  port: resolvedPort,
  waitForConnections: true,
  connectionLimit: resolvedPoolSize,
  queueLimit: 0,
});

// Query helper -> mirror mysql2 execute signature ([rows, fields])
export function query(sql, params = []) {
  return pool.execute(sql, params);
}

export function getConnection() {
  return pool.getConnection();
}

// Transaction helper (dipakai beberapa route)
export async function withTransaction(fn) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const res = await fn(conn);
    await conn.commit();
    return res;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
