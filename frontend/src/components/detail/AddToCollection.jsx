// Selector para agregar el juego a una de las colecciones del usuario.
// onSelect recibe el id de la colección elegida.
export function AddToCollection({ collections, busy, onSelect }) {
  return (
    <label>
      Agregar a una colección
      <select
        value=""
        disabled={busy}
        onChange={(e) => e.target.value && onSelect(e.target.value)}
      >
        <option value="">Elegí una colección</option>
        {collections.map((c) => (
          <option key={c.idColeccion} value={c.idColeccion}>
            {c.nombre}
          </option>
        ))}
      </select>
    </label>
  );
}
