import { useState, useEffect, useCallback } from 'react';
import { fetchGames } from '../services/api';
import GameForm from '../components/GameForm';
import GameList from '../components/GameList';
import './Home.css';

export default function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  const loadGames = useCallback(async () => {
    setError('');
    try {
      const { data } = await fetchGames();
      setGames(data);
    } catch {
      setError('Could not load games. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGames();
  }, [loadGames]);

  const handleGameCreated = (newGame) => {
    setGames((prev) => [newGame, ...prev]);
    setFormOpen(false);
  };

  // Replace stale game in list after a join
  const handleGameUpdated = (updatedGame) => {
    setGames((prev) =>
      prev.map((g) => (g.id === updatedGame.id ? updatedGame : g))
    );
  };

  return (
    <div className="home">
      <header className="home__header">
        <div className="container">
          <div className="home__header-inner">
            <div className="home__brand">
              <span className="home__brand-icon">🥒</span>
              <span className="home__brand-name">Pickleyard</span>
            </div>
            <button
              className="home__new-btn"
              onClick={() => setFormOpen((v) => !v)}
            >
              {formOpen ? 'Cancel' : '+ New Game'}
            </button>
          </div>
        </div>
      </header>

      <main className="home__main">
        <div className="container">
          {formOpen && (
            <section className="home__form-section">
              <h2 className="home__section-title">Create a Game</h2>
              <GameForm onGameCreated={handleGameCreated} />
            </section>
          )}

          <section className="home__list-section">
            <div className="home__list-header">
              <h2 className="home__section-title">Upcoming Games</h2>
              <span className="home__game-count">
                {!loading && !error ? `${games.length} scheduled` : ''}
              </span>
            </div>
            <GameList
              games={games}
              loading={loading}
              error={error}
              onGameUpdated={handleGameUpdated}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
