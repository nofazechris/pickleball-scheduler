import { useState } from 'react';
import { joinGame } from '../services/api';
import './GameCard.css';

const formatDate = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

const formatTime = (timeStr) => {
  const [h, m] = timeStr.split(':');
  const date = new Date();
  date.setHours(+h, +m);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

export default function GameCard({ game, onJoined }) {
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');

  const isFull = game.current_players >= game.max_players;
  const spotsLeft = game.max_players - game.current_players;

  const handleJoin = async () => {
    setJoining(true);
    setError('');
    try {
      const { data } = await joinGame(game.id);
      onJoined(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not join game.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <article className="game-card">
      <div className="game-card__header">
        <div className="game-card__location">{game.location}</div>
        <span className={`game-card__badge ${isFull ? 'game-card__badge--full' : ''}`}>
          {isFull ? 'Full' : `${spotsLeft} spot${spotsLeft !== 1 ? 's' : ''} left`}
        </span>
      </div>

      <div className="game-card__meta">
        <span className="game-card__meta-item">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="2" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M1 6h14" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M5 1v2M11 1v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {formatDate(game.game_date)}
        </span>
        <span className="game-card__meta-item">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 4.5V8l2.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {formatTime(game.game_time)}
        </span>
        <span className="game-card__meta-item">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M1 13c0-2.76 2.24-5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="11" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8.5 13c0-1.93 1.12-3 2.5-3s2.5 1.07 2.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {game.current_players} / {game.max_players}
        </span>
      </div>

      <div className="game-card__progress">
        <div
          className="game-card__progress-bar"
          style={{ width: `${(game.current_players / game.max_players) * 100}%` }}
        />
      </div>

      {error && <p className="game-card__error">{error}</p>}

      <button
        className="game-card__join-btn"
        onClick={handleJoin}
        disabled={isFull || joining}
      >
        {joining ? 'Joining…' : isFull ? 'Game Full' : 'Join Game'}
      </button>
    </article>
  );
}
