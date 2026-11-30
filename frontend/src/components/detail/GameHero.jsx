// Cabecera del detalle de un juego: portada, datos principales y botón para agregarlo.
// Si está en la biblioteca muestra también el favorito (se guarda al tocarlo) y las horas jugadas.
import { Link } from 'react-router-dom';
import { Plus, Check, Heart, Clock } from 'lucide-react';
import { Cover } from '../Cover';

export function GameHero({ game, user, inLibrary, favorite, hours, onToggleFavorite, busy, onAdd }) {
  return (
    <section
      className="detail-hero"
      style={
        game.imagen
          ? {
              backgroundImage: 'linear-gradient(0deg,#211e32, #211e3280),url(' + game.imagen + ')',
            }
          : {}
      }
    >
      {inLibrary && (
        <button
          type="button"
          className={'favorite-button hero-favorite' + (favorite ? ' active' : '')}
          disabled={busy}
          onClick={onToggleFavorite}
          aria-pressed={favorite}
          title={favorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
        >
          <Heart size={24} />
        </button>
      )}
      <Cover className="detail-cover" src={game.portadaUrl} title={game.titulo} />
      <div>
        <span className="eyebrow">EN TU RADAR · IGDB</span>
        <h1>{game.titulo}</h1>
        <div className="tags">
          {game.generos.map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>
        <p>
          {game.desarrolladora || 'Desarrollador sin informar'} ·{' '}
          {game.fechaLanzamiento?.slice(0, 4) || 'Fecha sin confirmar'}
        </p>
        <div className="detail-actions">
          {!user ? (
            <Link className="button primary" to="/login">
              Ingresá para guardar
            </Link>
          ) : inLibrary ? (
            <>
              <span className="button subtle">
                <Check size={17} />
                En tu biblioteca
              </span>
              <span className="hours-played">
                <Clock size={15} />
                {Number(hours) || 0} h jugadas
              </span>
            </>
          ) : (
            <button className="button primary" disabled={busy} onClick={onAdd}>
              <Plus size={17} />
              Agregar a mi biblioteca
            </button>
          )}
          {game.puntuacionApi && (
            <span className="rating-large">
              ★ {game.puntuacionApi}
              <small>IGDB / 10</small>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
