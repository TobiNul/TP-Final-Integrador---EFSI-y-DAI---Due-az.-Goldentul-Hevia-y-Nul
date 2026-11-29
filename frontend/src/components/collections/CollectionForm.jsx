// Formulario para crear una colección nueva o editar una existente (si recibe `collection`).
// onSubmit recibe { nombre, descripcion }.
export function CollectionForm({ collection, busy, onSubmit, onCancel }) {
  function submit(e) {
    e.preventDefault();
    onSubmit(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    <form className="panel collection-form" key={collection?.idColeccion || 'new'} onSubmit={submit}>
      <h2>{collection ? 'Editar colección' : 'Un lugar para tus juegos'}</h2>
      <label>
        Nombre
        <input
          name="nombre"
          required
          maxLength={100}
          defaultValue={collection?.nombre || ''}
          placeholder="Por ejemplo: Aventuras inolvidables"
        />
      </label>
      <label>
        Descripción
        <textarea
          name="descripcion"
          maxLength={1000}
          defaultValue={collection?.descripcion || ''}
          placeholder="¿Qué une a estos juegos?"
        />
      </label>
      <div className="button-row">
        <button className="button primary" disabled={busy}>
          Guardar colección
        </button>
        <button type="button" className="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
