// Grilla de GameCard. children es una función (juego) => acciones extra para cada tarjeta.
import { GameCard } from './GameCard';
import { Empty } from './Empty';

export function GameGrid({ games, children }) {
  return games.length ? (
    <div className="game-grid">
      {games.map((g) => (
        <GameCard key={g.id} game={g}>
          {children?.(g)}
        </GameCard>
      ))}
    </div>
  ) : (
    <Empty />
  );
}
