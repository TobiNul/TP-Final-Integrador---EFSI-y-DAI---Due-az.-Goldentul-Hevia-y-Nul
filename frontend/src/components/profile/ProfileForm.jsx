// Formulario de edición del perfil: nombre, avatar, biografía y preferencias.
// onSubmit recibe los datos con `preferencias` ya convertido en array.
export function ProfileForm({ user, busy, onSubmit, onCancel }) {
  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    onSubmit({
      ...f,
      preferencias: f.preferencias
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  }

  return (
    <form className="panel profile-form" onSubmit={submit}>
      <h2>Hacé tuyo este espacio</h2>
      <label>
        Nombre visible
        <input name="nombreCompleto" maxLength={120} defaultValue={user.nombreCompleto || ''} />
      </label>
      <label>
        Avatar (URL HTTPS)
        <input
          name="fotoPerfil"
          type="url"
          maxLength={2000}
          defaultValue={user.fotoPerfil || ''}
          placeholder="https://…"
        />
      </label>
      <label>
        Biografía
        <textarea name="biografia" maxLength={1000} defaultValue={user.biografia || ''} />
      </label>
      <label>
        Preferencias, separadas por comas
        <input
          name="preferencias"
          defaultValue={user.preferencias.join(', ')}
          placeholder="RPG, Aventura, Cooperativo"
        />
      </label>
      <div className="button-row">
        <button className="button primary" disabled={busy}>
          Guardar perfil
        </button>
        <button className="button" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
