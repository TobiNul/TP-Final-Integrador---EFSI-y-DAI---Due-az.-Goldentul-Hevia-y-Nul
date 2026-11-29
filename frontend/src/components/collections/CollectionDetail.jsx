// Contenido de una colección: cantidad de juegos, botón para borrarla y grilla con sus juegos.
// `games` es la biblioteca completa; acá se filtran los que pertenecen a la colección.
import { Trash2 } from 'lucide-react';
import { GameGrid } from '../GameGrid';

export function CollectionDetail({ collection, games, busy, onDelete, onRemoveGame }) {
  return (
    <>
      <div className="filterbar">
        <span>{collection.juegos.length} juegos</span>
        <button className="danger-link" disabled={busy} onClick={onDelete}>
          <Trash2 size={15} />
          Borrar colección
        </button>
      </div>
      <GameGrid games={games.filter((g) => collection.juegos.includes(g.id))}>
        {(g) => (
          <button className="danger-link" disabled={busy} onClick={() => onRemoveGame(g)}>
            Quitar de colección
          </button>
        )}
      </GameGrid>
      <p className="muted collection-tip">
        Agregá juegos a esta colección desde el detalle de cualquier título de tu biblioteca.
      </p>
    </>
  );
}
