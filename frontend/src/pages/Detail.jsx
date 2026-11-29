// Detalle de un juego: datos del catálogo y, si está en la biblioteca, la experiencia del usuario.
import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLoad } from '../hooks/useLoad';
import { useAction } from '../hooks/useAction';
import { catalogService } from '../services/catalogService';
import { personalService } from '../services/personalService';
import { ErrorBox, Loading, GameHero, ExperienceForm, AddToCollection } from '../components';

export default function Detail() {
  const { id } = useParams(),
    { user } = useAuth(),
    { busy, error, success, run } = useAction();

  const loader = useCallback(async () => {
    const [library, collections] = await Promise.all([
      user ? personalService.library() : Promise.resolve([]),
      user ? personalService.collections() : Promise.resolve([]),
    ]);
    const stored = library.find((g) => String(g.idExterno) === id);
    const game = stored
      ? { ...stored, id: Number(stored.idExterno) }
      : await catalogService.detail(id);
    return [game, library, collections];
  }, [id, user]);

  const loaded = useLoad(loader);

  if (loaded.error) return <ErrorBox message={loaded.error} retry={loaded.reload} />;

  if (loaded.loading || !loaded.data) return <Loading />;

  const [game, library, collections] = loaded.data,
    entry = library.find((g) => String(g.idExterno) === id);

  const action = (fn, message) => run(fn, { success: message, onSuccess: loaded.reload });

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
          <p className="description">{game.descripcion}</p>
          <h3>Plataformas</h3>
          <div className="tags">
            {game.plataformas.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <p className="muted">
            Información y portadas: IGDB. Las descripciones conservan el idioma del catálogo.
          </p>
        </section>
        <aside className="panel">
          <h2>Tu experiencia</h2>
          {entry ? (
            <>
              <ExperienceForm
                entry={entry}
                busy={busy}
                onSave={(data) =>
                  action(() => personalService.update(entry.id, data), 'Cambios guardados.')
                }
              />
              <AddToCollection
                collections={collections}
                busy={busy}
                onSelect={(collectionId) =>
                  action(
                    () => personalService.addToCollection(collectionId, entry.id),
                    'Juego agregado a la colección.',
                  )
                }
              />
              <button
                className="danger-link"
                disabled={busy}
                onClick={() =>
                  action(() => personalService.remove(entry.id), 'Juego quitado de la biblioteca.')
                }
              >
                Quitar de mi biblioteca
              </button>
            </>
          ) : (
            <p className="muted">
              Guardá este juego para registrar tu progreso, puntuación y reseña.
            </p>
          )}
        </aside>
      </div>
    </>
  );
}
