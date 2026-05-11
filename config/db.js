// config/db.js
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'edunode',
  // ... other config
});

async function query(sql, params = []) {
  const start = Date.now();
  const result = await pool.query(sql, params);
  // Log duration for performance monitoring
  return result;
}

module.exports = { pool, query };