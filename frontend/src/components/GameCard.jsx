// Tarjeta de un juego (catálogo o biblioteca). children agrega acciones debajo de la info.
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import { states } from '../constants';
import { Cover } from './Cover';

export function GameCard({ game, children }) {
  const href = '/juego/' + (game.idExterno || game.id);
  return (
    <article className="game-card">
      <Link to={href} className="game-cover">
        <Cover src={game.portadaUrl} title={game.titulo} />
        <span className="cover-shade" />
        {game.esFavorito && (
          <span className="favorite-badge">
            <Heart size={15} fill="currentColor" />
          </span>
        )}
        {game.puntuacionApi && <span className="score">★ {game.puntuacionApi}</span>}
        <span className="cover-action">
          Ver juego <ArrowUpRight size={16} />
        </span>
      </Link>
      <div className="game-info">
        <span className="game-genre">{game.generos?.slice(0, 2).join(' · ') || 'Videojuego'}</span>
        <Link to={href}>
          <h3>{game.titulo}</h3>
        </Link>
        <div className="game-meta">
          <span>{game.fechaLanzamiento?.slice(0, 4) || 'Sin fecha'}</span>
          {game.estado ? (
            <span className={'status status-' + states.indexOf(game.estado)}>
              <i />
              {game.estado}
            </span>
          ) : (
            <span>{game.plataformas?.[0] || 'Multiplataforma'}</span>
          )}
        </div>
        {children}
      </div>
    </article>
  );
}
