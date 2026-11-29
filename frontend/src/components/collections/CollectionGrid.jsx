// Grilla de colecciones del usuario (con mosaico de portadas) y tarjeta para crear una nueva.
import { Link } from 'react-router-dom';
import { Plus, Layers, ArrowUpRight } from 'lucide-react';
import { Cover } from '../Cover';

export function CollectionGrid({ collections, games, onNew }) {
  return (
    <div className="collections-grid">
      {collections.map((c) => (
        <Link className="collection-card" to={'/colecciones/' + c.idColeccion} key={c.idColeccion}>
          <div className="collection-mosaic">
            {games
              .filter((g) => c.juegos.includes(g.id))
              .slice(0, 3)
              .map((g) => (
                <Cover key={g.id} src={g.portadaUrl} title={g.titulo} />
              ))}
            {!c.juegos.length && <Layers size={50} />}
          </div>
          <div className="collection-card-body">
            <span className="eyebrow">COLECCIÓN PERSONAL</span>
            <h2>{c.nombre}</h2>
            <p>{c.descripcion || 'Una selección de tu universo gamer.'}</p>
            <span>
              {c.juegos.length} juegos
              <ArrowUpRight size={20} />
            </span>
          </div>
        </Link>
      ))}
      <button className="new-collection" onClick={onNew}>
        <Plus size={34} />
        <strong>Tu próxima colección</strong>
        <span>Un nuevo lugar para tus historias</span>
      </button>
    </div>
  );
}
