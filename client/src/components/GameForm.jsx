import { useState } from 'react';
import { createGame } from '../services/api';
import './GameForm.css';

const DEFAULT_FORM = {
  location: '',
  game_date: '',
  game_time: '',
  max_players: '',
};

export default function GameForm({ onGameCreated }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { data } = await createGame({
        ...form,
        max_players: parseInt(form.max_players, 10),
      });
      onGameCreated(data);
      setForm(DEFAULT_FORM);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create game.');
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <div className="game-form__row">
        <div className="game-form__field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Riverside Park Court 3"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="game-form__row game-form__row--split">
        <div className="game-form__field">
          <label htmlFor="game_date">Date</label>
          <input
            id="game_date"
            name="game_date"
            type="date"
            min={today}
            value={form.game_date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="game-form__field">
          <label htmlFor="game_time">Time</label>
          <input
            id="game_time"
            name="game_time"
            type="time"
            value={form.game_time}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="game-form__row">
        <div className="game-form__field">
          <label htmlFor="max_players">Max Players</label>
          <input
            id="max_players"
            name="max_players"
            type="number"
            min="2"
            max="100"
            placeholder="e.g. 4"
            value={form.max_players}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {error && <p className="game-form__error">{error}</p>}

      <button className="game-form__submit" type="submit" disabled={submitting}>
        {submitting ? 'Creating…' : 'Create Game'}
      </button>
    </form>
  );
}
