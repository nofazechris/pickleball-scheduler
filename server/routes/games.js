const express = require('express');
const { getGames, createGame, joinGame } = require('../controllers/gameController');

const router = express.Router();

router.get('/', getGames);
router.post('/', createGame);
router.post('/:id/join', joinGame);

module.exports = router;
