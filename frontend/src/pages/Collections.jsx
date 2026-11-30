// Colecciones del usuario: listado general (/colecciones) o detalle de una (/colecciones/:id).
import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Plus, ArrowLeft, Pencil } from 'lucide-react';
import { personalService } from '../services/personalService';
import { useLoad } from '../hooks/useLoad';
import { useAction } from '../hooks/useAction';
import {
  PageTitle,
  ErrorBox,
  Loading,
  Empty,
  CollectionForm,
  CollectionDetail,
  CollectionGrid,
} from '../components';

async function load() {
  const collections = await personalService.collections();
  const library = await personalService.library();
  return [collections, library];
}

export default function Collections() {
  const { id } = useParams(),
    navigate = useNavigate(),
    { data, error, loading, reload } = useLoad(load),
    { busy, error: message, run } = useAction();

  const [form, setForm] = useState(false),
    [editing, setEditing] = useState(null);

  const [collections = [], games = []] = data || [],
    selected = id ? collections.find((c) => String(c.idColeccion) === id) : null;

  // Ejecuta la acción, corre `done` si salió bien y recarga los datos.
  const act = (fn, done) =>
    run(fn, {
      onSuccess: () => {
        done?.();
        reload();
      },
    });

  function save(values) {
    act(
      () =>
        editing
          ? personalService.editCollection(editing.idColeccion, values)
          : personalService.createCollection(values),
      () => {
        setForm(false);
        setEditing(null);
      },
    );
  }

  if (error) return <ErrorBox message={error} retry={reload} />;
  if (loading) return <Loading />;

  if (id && !selected)
    return (
      <Empty
        title="Colección no encontrada"
        text="La colección no existe o no pertenece a tu cuenta."
        action={false}
      />
    );

  return (
    <>
      {id && (
        <Link className="back-link" to="/colecciones">
          <ArrowLeft size={16} />
          Todas mis colecciones
        </Link>
      )}
      <PageTitle
        title={selected?.nombre || 'Mis colecciones'}
        eyebrow="A TU MANERA"
        description={selected?.descripcion || 'Ordená tus aventuras. Creá algo muy tuyo.'}
      >
        <button
          className="button primary"
          onClick={() => {
            setEditing(selected);
            setForm(!form);
          }}
        >
          {selected ? <Pencil size={17} /> : <Plus size={17} />}{' '}
          {selected ? 'Editar colección' : 'Nueva colección'}
        </button>
      </PageTitle>
      {message && <ErrorBox message={message} />}{' '}
      {form && (
        <CollectionForm
          collection={editing}
          busy={busy}
          onSubmit={save}
          onCancel={() => setForm(false)}
        />
      )}

      {selected ? (
        <CollectionDetail
          collection={selected}
          games={games}
          busy={busy}
          onDelete={() =>
            act(
              () => personalService.deleteCollection(selected.idColeccion),
              () => navigate('/colecciones'),
            )
          }
          onRemoveGame={(g) =>
            act(() => personalService.removeFromCollection(selected.idColeccion, g.id))
          }
        />
      ) : collections.length ? (
        <CollectionGrid
          collections={collections}
          games={games}
          onNew={() => {
            setEditing(null);
            setForm(true);
          }}
        />
      ) : (
        <Empty
          title="Tu colección, tus reglas"
          text="Creá tu primera colección con el botón de arriba."
          action={false}
        />
      )}
    </>
  );
}
