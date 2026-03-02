import GameCard from './GameCard';
import './GameList.css';

export default function GameList({ games, loading, error, onGameUpdated }) {
  if (loading) {
    return (
      <div className="game-list__state">
        <div className="game-list__spinner" />
        <span>Loading games…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="game-list__state game-list__state--error">
        {error}
      </div>
    );
  }

  if (!games.length) {
    return (
      <div className="game-list__state game-list__state--empty">
        <p>No upcoming games yet.</p>
        <p>Create one above to get started.</p>
      </div>
    );
  }

  return (
    <div className="game-list">
      {games.map((game) => (
        <GameCard key={game.id} game={game} onJoined={onGameUpdated} />
      ))}
    </div>
  );
}
