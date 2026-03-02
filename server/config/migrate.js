require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const pool = require('../db');

const migrate = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE EXTENSION IF NOT EXISTS "pgcrypto";

      CREATE TABLE IF NOT EXISTS games (
        id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        location    TEXT NOT NULL,
        game_date   DATE NOT NULL,
        game_time   TIME NOT NULL,
        max_players INTEGER NOT NULL,
        current_players INTEGER NOT NULL DEFAULT 0,
        created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);
    console.log('Migration complete.');
  } finally {
    client.release();
    await pool.end();
  }
};

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});