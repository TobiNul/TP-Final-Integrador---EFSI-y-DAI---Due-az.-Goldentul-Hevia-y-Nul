// Colecciones del usuario como chips: las que ya tienen el juego aparecen marcadas.
// Tocar un chip agrega o quita el juego; onToggle recibe la colección y si ya lo tenía.
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';

export function AddToCollection({ collections, gameId, busy, onToggle }) {
  return (
    <section className="panel collection-picker">
      <h2>Colecciones</h2>
      <div className="collection-chips">
        {collections.map((c) => {
          const inside = c.juegos?.includes(gameId);
          return (
            <button
              key={c.idColeccion}
              type="button"
              className={inside ? 'active' : ''}
              aria-pressed={inside}
              disabled={busy}
              onClick={() => onToggle(c, inside)}
            >
              {inside ? <Check size={13} /> : <Plus size={13} />}
              {c.nombre}
            </button>
          );
        })}
        <Link to="/colecciones">
          <Plus size={13} />
          Nueva colección
        </Link>
      </div>
    </section>
  );
}
