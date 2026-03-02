const pool = require('../db');

const findAll = async () => {
  const { rows } = await pool.query(
    `SELECT * FROM games WHERE game_date >= CURRENT_DATE ORDER BY game_date ASC, game_time ASC`
  );
  return rows;
};

const create = async ({ location, game_date, game_time, max_players }) => {
  const { rows } = await pool.query(
    `INSERT INTO games (location, game_date, game_time, max_players)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [location, game_date, game_time, max_players]
  );
  return rows[0];
};

// Uses a transaction to safely increment current_players with a capacity check
const join = async (id) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const { rows } = await client.query(
      `SELECT current_players, max_players FROM games WHERE id = $1 FOR UPDATE`,
      [id]
    );

    if (!rows.length) {
      await client.query('ROLLBACK');
      return { error: 'NOT_FOUND' };
    }

    const game = rows[0];
    if (game.current_players >= game.max_players) {
      await client.query('ROLLBACK');
      return { error: 'FULL' };
    }

    const { rows: updated } = await client.query(
      `UPDATE games SET current_players = current_players + 1 WHERE id = $1 RETURNING *`,
      [id]
    );

    await client.query('COMMIT');
    return { game: updated[0] };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

module.exports = { findAll, create, join };
