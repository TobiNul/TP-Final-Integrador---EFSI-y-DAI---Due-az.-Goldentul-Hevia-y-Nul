// Detalle de un juego: datos del catálogo y, si está en la biblioteca, la experiencia del usuario.
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLoad } from '../hooks/useLoad';
import { useAction } from '../hooks/useAction';
import { catalogService } from '../services/catalogService';
import { personalService } from '../services/personalService';
import { ErrorBox, Loading, GameHero, ExperienceForm, AddToCollection } from '../components';

// Convierte la fecha ISO del backend en algo legible (ej. 12 feb 1990).
function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function Detail() {
  const { id } = useParams(),
    { user } = useAuth(),
    { busy, error, success, run } = useAction();

  async function loader() {
    const library = user ? await personalService.library() : [];
    const collections = user ? await personalService.collections() : [];
    const stored = library.find((g) => String(g.idExterno) === id);
    const game = stored
      ? { ...stored, id: Number(stored.idExterno) }
      : await catalogService.detail(id);
    return [game, library, collections];
  }

  const loaded = useLoad(loader, [id, user]);

  if (loaded.error) return <ErrorBox message={loaded.error} retry={loaded.reload} />;

  // Solo se muestra el cargando la primera vez; al recargar (ej. tocar el corazón)
  // se mantiene la página para no borrar lo que el usuario está escribiendo.
  if (!loaded.data || (loaded.loading && String(loaded.data[0].id) !== id)) return <Loading />;

  const [game, library, collections] = loaded.data,
    entry = library.find((g) => String(g.idExterno) === id);

  // Solo se muestran los datos que el catálogo trae.
  const facts = [
    ['Desarrolladora', game.desarrolladora],
    ['Publisher', game.publisher],
    ['Lanzamiento', formatDate(game.fechaLanzamiento)],
  ].filter(([, value]) => value);

  const action = (fn, message) => run(fn, { success: message, onSuccess: loaded.reload });

  // El backend pide la experiencia completa: se parte de lo guardado y se pisan los cambios.
  const saveEntry = (changes, message = 'Cambios guardados.') =>
    action(
      () =>
        personalService.update(entry.id, {
          estado: entry.estado,
          esFavorito: entry.esFavorito,
          puntuacion: entry.puntuacion,
          resena: entry.resena || '',
          horas: Number(entry.horas),
          ...changes,
        }),
      message,
    );

  const toggleFavorite = () =>
    saveEntry(
      { esFavorito: !entry.esFavorito },
      entry.esFavorito ? 'Quitado de favoritos.' : 'Agregado a favoritos.',
    );

  return (
    <>
      <Link className="back-link" to="/explorar">
        <ArrowLeft size={16} />
        Volver a explorar
      </Link>
      <GameHero
        game={game}
        user={user}
        inLibrary={!!entry}
        favorite={entry?.esFavorito}
        hours={entry?.horas}
        onToggleFavorite={toggleFavorite}
        busy={busy}
        onAdd={() => action(() => personalService.add(id), 'Juego agregado a tu biblioteca.')}
      />
      {error && <ErrorBox message={error} />}
      <p role="status" className="success">
        {success}
      </p>
      <div className="detail-columns">
        <section className="panel">
          <h2>Acerca del juego</h2>
          <p className="description">
            {game.descripcion || 'Este juego todavía no tiene descripción.'}
          </p>
          {facts.length > 0 && (
            <dl className="detail-facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {game.plataformas?.length > 0 && (
            <div className="tags detail-platforms">
              {game.plataformas.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          )}
        </section>
        <div className="detail-side">
          <aside className="panel">
            <h2>Tu experiencia</h2>
            {entry ? (
              <ExperienceForm key={entry.id} entry={entry} busy={busy} onSave={saveEntry} />
            ) : (
              <p className="muted">
                Guardá este juego para registrar tu progreso, puntuación y reseña.
              </p>
            )}
          </aside>
          {entry && (
            <AddToCollection
              collections={collections}
              gameId={entry.id}
              busy={busy}
              onToggle={(collection, inside) =>
                inside
                  ? action(
                      () => personalService.removeFromCollection(collection.idColeccion, entry.id),
                      'Quitado de ' + collection.nombre + '.',
                    )
                  : action(
                      () => personalService.addToCollection(collection.idColeccion, entry.id),
                      'Agregado a ' + collection.nombre + '.',
                    )
              }
            />
          )}
        </div>
      </div>
      {entry && (
        <div className="detail-footer">
          <button
            className="remove-button"
            disabled={busy}
            onClick={() =>
              action(() => personalService.remove(entry.id), 'Juego quitado de la biblioteca.')
            }
          >
            <Trash2 size={14} />
            Quitar de mi biblioteca
          </button>
        </div>
      )}
    </>
  );
}
