const Game = require('../models/game');

const getGames = async (req, res) => {
  try {
    const games = await Game.findAll();
    res.json(games);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch games.' });
  }
};

const createGame = async (req, res) => {
  const { location, game_date, game_time, max_players } = req.body;

  if (!location || !game_date || !game_time || !max_players) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  if (max_players < 2 || max_players > 100) {
    return res.status(400).json({ message: 'Max players must be between 2 and 100.' });
  }

  try {
    const game = await Game.create({ location, game_date, game_time, max_players });
    res.status(201).json(game);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create game.' });
  }
};

const joinGame = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await Game.join(id);

    if (result.error === 'NOT_FOUND') {
      return res.status(404).json({ message: 'Game not found.' });
    }

    if (result.error === 'FULL') {
      return res.status(409).json({ message: 'This game is already full.' });
    }

    res.json(result.game);
  } catch (err) {
    res.status(500).json({ message: 'Failed to join game.' });
  }
};

module.exports = { getGames, createGame, joinGame };
